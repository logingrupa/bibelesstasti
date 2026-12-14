import { writeFileSync } from 'node:fs'
import { createExample } from './example.js'

const example = await createExample()
writeFileSync(new URL('./sogu-2.json', import.meta.url), JSON.stringify(example, null, 2) + '\n')
