import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { promisify } from 'node:util'
import { brotliCompress, constants, gzip } from 'node:zlib'

const packers = {
  br: (content) =>
    promisify(brotliCompress)(content, {
      params: {
        [constants.BROTLI_PARAM_QUALITY]: 9,
        [constants.BROTLI_PARAM_SIZE_HINT]: content.length,
      },
    }),
  gzip: (content) => promisify(gzip)(content, { level: 9 }),
}
const isPackable = (filename) => !filename.endsWith('.webp')

export function acceptedEncoding(header = '') {
  const accepted = header.split(',').map((entry) => entry.trim().split(/\s*;\s*/))
  return Object.keys(packers).find((encoding) =>
    accepted.some(([name, quality]) => name === encoding && !/^q=0(\.0*)?$/.test(quality ?? '')),
  )
}

// Packs each file once per encoding. Requests that come at the same time share the work.
export function createPackedFiles(directory) {
  const packed = new Map()
  async function prepare(filename, encoding) {
    const source = await readFile(new URL(filename, directory))
    const content = encoding ? await packers[encoding](source) : source
    return { content, encoding, etag: '"' + createHash('sha256').update(content).digest('base64url') + '"' }
  }
  async function read(filename, wanted) {
    const encoding = isPackable(filename) ? wanted : undefined
    if (!encoding) return prepare(filename)
    const key = encoding + ':' + filename
    if (!packed.has(key)) packed.set(key, prepare(filename, encoding))
    try {
      return await packed.get(key)
    } catch (error) {
      packed.delete(key)
      throw error
    }
  }
  async function warm(filenames) {
    for (const filename of filenames.filter(isPackable)) await read(filename, 'br')
  }
  return { read, warm }
}
