import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z as schema } from 'zod'
import { loadChapter, readCatalog } from './load-chapter.js'
import { worldData } from './world-data.js'
import { selectionHash } from '../shared/links.js'

const server = new McpServer({ name: 'judges-world', version: '1.0.0' })
const chapter = await loadChapter(readCatalog().find((entry) => entry.path === 'sogu/2/'))
const { panels, locations, grids } = worldData(chapter)
const verse = schema.number().int().min(1).max(panels.length)
function tool(name, description, fields, read) {
  server.registerTool(
    name,
    {
      description,
      inputSchema: schema.strictObject(fields),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    (input) => {
      const data = read(input)
      return { content: [{ type: 'text', text: JSON.stringify(data) }] }
    },
  )
}
function landmark({ key, name, modernName, latitude, longitude, note, certainty }) {
  const { heights } = grids[key]
  const meters = {
    minimum: Math.min(...heights),
    center: heights[Math.floor(heights.length / 2)],
    maximum: Math.max(...heights),
  }
  return { key, name, modernName, latitude, longitude, note, certainty, meters }
}
tool(
  'list_scenes',
  'List Judges 2 shots, actors, weather and modern terrain references. Locations are approximate.',
  {},
  () => ({
    scenes: panels.map(({ verseNumber, title, cue, place, hour, weather, cast, illustration }) => ({
      verseNumber,
      title,
      cue,
      place,
      hour,
      weather,
      roles: illustration ? [illustration.role] : cast.map((person) => person.role),
    })),
    landmarks: locations.map(landmark),
    routes: chapter.geography.routes,
  }),
)
tool(
  'inspect_scene',
  'Read camera, cast, actions and elevation in meters around the modern reference point.',
  { verse },
  ({ verse }) => {
    const panel = panels[verse - 1]
    return { ...panel, terrain: landmark(locations.find((place) => place.key === panel.place)) }
  },
)
tool(
  'preview_scene',
  'Return local and site-relative preview links. Omit hour to use scene lighting. Half hours allowed.',
  {
    verse,
    language: schema.enum(['lv', 'web', 'kjv']).default('lv'),
    hour: schema.number().min(0).max(23.5).multipleOf(0.5).optional(),
  },
  ({ verse, language, hour }) => {
    const path =
      chapter.path +
      'world.html' +
      (hour === undefined ? '' : '?hour=' + hour) +
      selectionHash(verse, language)
    return {
      local: new URL('../dist/' + path, import.meta.url).href,
      path: '/' + path,
      hour: hour ?? panels[verse - 1].hour,
    }
  },
)
await server.connect(new StdioServerTransport())
