import { readdir, readFile } from 'node:fs/promises'
import { extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const excluded = new Set(['node_modules', 'dist', '.git', '.codex', '.agents'])
const extensions = new Set(['.vue', '.js', '.mjs', '.json', '.css', '.html', '.md', '.txt', '.yml', '.yaml'])
const decoder = new TextDecoder('utf-8', { fatal: true })
const suspicious = /\uFFFD|[\u0080-\u009F]|[\u00C2\u00C3\u00D8\u00D9][\u0080-\u00BF\u0152\u0153\u0160\u0161\u0178\u017D\u017E\u0192\u02C6\u02DC\u2000-\u206F\u20AC\u2122]/u
let errors = 0
let checked = 0

async function scan(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (excluded.has(entry.name) || entry.isSymbolicLink()) continue
    const path = join(directory, entry.name)
    if (entry.isDirectory()) {
      await scan(path)
      continue
    }
    if (!extensions.has(extname(entry.name)) && entry.name !== '.editorconfig') continue
    checked++
    let source
    try {
      source = decoder.decode(await readFile(path))
    } catch (error) {
      console.error(`${relative(root, path)}: cannot read valid UTF-8 (${error.message})`)
      errors++
      continue
    }
    source.split(/\r?\n/).forEach((line, index) => {
      if (suspicious.test(line)) {
        console.error(`${relative(root, path)}:${index + 1}: possible corrupted text; restore from a known-good source.`)
        errors++
      }
    })
  }
}

await scan(root)
if (errors) {
  console.error(`Encoding check failed: ${errors} issue(s).`)
  process.exitCode = 1
} else {
  console.log(`Encoding check passed: ${checked} files are valid UTF-8 with no detected corruption.`)
}
