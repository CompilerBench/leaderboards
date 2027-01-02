import { ref, triggerRef } from 'vue'
import english from '../words/english.json'
import { find, run } from './files'
import { keep } from './storage'
import { TONGUES, wish } from './tongues'

export { TONGUES }

/**
 * How Steam does it: every language is one file of tokens named after its Steam code, a token that
 * nobody translated yet falls back to English, and the menu shows each language in its own words.
 * English is always here. The others are scripts of their own, so you only download the one you read.
 */
export type Token = keyof typeof english
export type Words = Partial<Record<Token, string>> & Record<string, string | string[] | undefined>
/** The languages that have arrived. */
export const WORDS: Record<string, Words> = { english: english as Words }
/** Brings one more language. False means it could not be had. */
export async function learn(code: string): Promise<boolean> {
  if (WORDS[code]) return true
  let words: Words | undefined
  if (import.meta.env.DEV) words = ((await import(`../words/${code}.json`)) as { default: Words }).default
  else if (await run(find('words', code))) words = (window as { CompilerBenchWords?: Record<string, Words> }).CompilerBenchWords?.[code]
  if (words) WORDS[code] = words
  return !!words
}

export const tongue = ref('english')
const web = () => TONGUES.find((l) => l.code === tongue.value)?.web ?? 'en'
const words = () => WORDS[tongue.value] ?? WORDS.english!

let wanted = 'english'
/** The page changes once the words are here. Until then, and if they never come, it stays as it is. */
async function wear(code: string): Promise<boolean> {
  wanted = code
  const came = await learn(code)
  if (wanted !== code) return false // somebody picked another one meanwhile
  if (came) tongue.value = code
  else triggerRef(tongue) // the menu goes back to what you are reading
  document.documentElement.lang = web()
  return came
}
/** Resolves when the page can be drawn in the visitor's own language. */
export const start = () => wear(wish())
export async function speak(code: string) {
  if (!(await wear(code))) return
  keep('language', code)
  // A link somebody sent you must not win over what you just picked.
  const url = new URL(window.location.href)
  if (!url.searchParams.has('l')) return
  url.searchParams.set('l', code)
  try {
    window.history.replaceState(window.history.state, '', url)
  } catch { /* file:// pages may refuse */ }
}

const fill = (text: string, given: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (all, key: string) => String(given[key] ?? all))
export const t = (key: Token, given: Record<string, string | number> = {}) => fill(words()[key] ?? english[key] ?? key, given)
/** For tokens built from data, such as a special move. The data brings its own English. */
export const say = (key: string, fallback: string) => { const word = words()[key]; return typeof word === 'string' ? word : fallback }
/** Trash talk is a list of lines per mood. A language that has its own never mixes in English ones. */
export function talk(key: string, english: string[] | undefined): string[] | undefined {
  const lines = words()[key]
  return Array.isArray(lines) ? lines : words()['talk.enter'] ? undefined : english
}

export const count = (n: number) => n.toLocaleString(web())
export const decimal = (n: number, digits: number) => n.toLocaleString(web(), { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: digits === 0 })
