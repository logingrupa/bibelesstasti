import { rowStep, columnStep } from '../reader/world/profile.js'
import { fromArrayBuffer } from 'geotiff'
import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { gridSize, terrainNotice } from './world-data.js'

const folder = new URL('../books/sogu/2/', import.meta.url)
const sources = new Map([
  [31, '29baca4a170117c090c2ab1f2a4ade53ed1dd085cdbbfaa005631049462221cf'],
  [32, '5b088dc8b6d9fab50873ea6daf7459141b4ee2e52cdd23b73297adf6bf602d22'],
])
const rasters = new Map()
async function loadTile(latitude, checksum) {
  const name = `Copernicus_DSM_COG_10_N${latitude}_00_E035_00_DEM`
  const source = process.argv[2]
  const bytes = source
    ? await readFile(join(source, name + '.tif'))
    : Buffer.from(
        await (
          await fetch(`https://copernicus-dem-30m.s3.amazonaws.com/${name}/${name}.tif`, {
            signal: AbortSignal.timeout(90000),
          })
        ).arrayBuffer(),
      )
  assert.equal(createHash('sha256').update(bytes).digest('hex'), checksum, 'sogu/2 terrain source ' + name)
  const raster = await fromArrayBuffer(
    bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
  )
  const image = await raster.getImage()
  assert.equal(image.getWidth(), 3600)
  assert.equal(image.getHeight(), 3600)
  const [heights] = await image.readRasters()
  rasters.set(latitude, heights)
}

function sampleGrid({ latitude, longitude, key }) {
  const center = (gridSize - 1) / 2
  const aspect = Math.cos((latitude * Math.PI) / 180)
  const heights = Array.from({ length: gridSize ** 2 }, (unused, index) => {
    const offsetNorth = center - Math.floor(index / gridSize)
    const offsetEast = (index % gridSize) - center
    const north = Math.round(latitude * 3600) + offsetNorth * 3
    const east = Math.round((longitude - 35) * 3600 + (offsetEast * 3) / aspect)
    const tile = Math.ceil(north / 3600) - 1
    const row = (tile + 1) * 3600 - north
    const height = rasters.get(tile)?.[row * 3600 + east]
    assert(east >= 0 && east < 3600 && Number.isFinite(height), 'sogu/2 terrain outside tiles: ' + key)
    return Math.round(height)
  })
  return [key, { latitude, longitude, heights }]
}
const { geography } = JSON.parse(await readFile(new URL('chapter.json', folder), 'utf8'))
for (const [latitude, checksum] of sources) await loadTile(latitude, checksum)
const grids = Object.fromEntries(geography.locations.map(sampleGrid))
const channel = rasters.get(31)
grids.jordana.channel = Array.from({ length: 33 ** 2 }, (unused, index) => {
  const row = 582 + Math.floor(index / 33) - 16
  const column = 1972 + (index % 33) - 16
  return Math.round(channel[row * 3600 + column] * 10) / 10
})
function peak(bearing, start, end) {
  const angle = (bearing * Math.PI) / 180
  let highest = -Infinity
  for (let distance = start; distance <= end; distance += 10) {
    const row = Math.round(582 - (distance * Math.cos(angle)) / rowStep)
    const column = Math.round(1972 + (distance * Math.sin(angle)) / columnStep)
    const elevation = rasters.get(row < 0 ? 32 : 31)[(row < 0 ? 3600 + row : row) * 3600 + column]
    assert(column >= 0 && column < 3600 && Number.isFinite(elevation), 'sogu/2 terrain.json horizon')
    highest = Math.max(highest, Math.atan2(elevation - grids.jordana.channel[544], distance))
  }
  return Math.round(1000 * highest)
}
const ranges = [500, 4000, 10000, 16000, 36000]
grids.jordana.horizon = Array.from({ length: 360 }, (unused, bearing) =>
  ranges.slice(1).map((end, index) => peak(bearing, ranges[index], end)),
).flat()
await writeFile(new URL('art/terrain.json', folder), JSON.stringify({ notice: terrainNotice, grids }) + '\n')
