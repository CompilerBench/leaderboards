import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import type { TestProject } from 'vitest/node'

declare module 'vitest' {
  interface ProvidedContext { arena: string }
}

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url))

/**
 * Runs once, before all tests. It gets the data the pages have, with made-up numbers, so the tests need no build and say the same everywhere.
 * That takes Python a while, which is why the test files share it.
 */
export default function setup(project: TestProject) {
  project.provide('arena', execFileSync('python3', [at('../../tests/pretend.py')], { encoding: 'utf8', maxBuffer: 2 ** 25 }))
}
