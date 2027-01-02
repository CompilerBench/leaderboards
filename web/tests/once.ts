import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { TestProject } from 'vitest/node'
import type { RawData } from '../src/lib/types'

declare module 'vitest' {
  interface ProvidedContext { arena: string }
}

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url))

/**
 * Runs once, before all tests. It gets the data of the published pages. Until languages are measured nobody has a number, so it makes some up.
 * That takes Python a while, which is why the test files share it.
 */
export default function setup(project: TestProject) {
  const page = at('../../docs/assets/numbers.js')
  let arena = (existsSync(page) && readFileSync(page, 'utf8').replace('window.CompilerBenchData=', '')) || ''
  if (!arena) throw new Error('docs/assets/numbers.js is missing. Run python3 arena.py render.')
  if (!(JSON.parse(arena) as RawData).real.length) arena = execFileSync('python3', [at('../../tests/pretend.py')], { encoding: 'utf8', maxBuffer: 2 ** 25 })
  project.provide('arena', arena)
}
