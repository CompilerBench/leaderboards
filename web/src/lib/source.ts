import { find, run } from './files'

/** Plain code, a comment or a text. engine/snippets.py cuts them. */
export type Piece = [kind: 0 | 1 | 2, text: string]
export interface Program { path: string; code: Piece[] }
type Shelf = Record<string, Record<string, Program>>

const shelf = () => ((window as { CompilerBenchCode?: Shelf }).CompilerBenchCode ??= {})
const coming = new Map<string, Promise<unknown>>()

/** The program a language wrote for a job. Null when it shares a file with other jobs, or can't be had. */
export async function program(lang: string, job: string): Promise<Program | null> {
  if (!shelf()[lang]) {
    if (!coming.has(lang)) coming.set(lang, run(find('code', lang)))
    await coming.get(lang)
    coming.delete(lang)
  }
  return shelf()[lang]?.[job] ?? null
}

/** Words that many languages keep for themselves. Good enough to find your way, in a language nobody has a highlighter for. */
const KEYWORDS = new Set(('abstract alias and as assert async await begin bool break byte case catch char class const constexpr continue data def defer defn delete do double else elif elsif end ensure enum exception export extends '
  + 'extern false final finally float fn for foreach from fun func function if impl implements import in include inline int interface is lambda let loop macro match mod module mut namespace new nil none null object of open operator '
  + 'or override package private proc protected pub public raise record rec ref require rescue return sealed self static struct super switch template then this throw throws trait true try type typedef typename typeof uint union unless '
  + 'unsafe unsigned until use using val var virtual void when where while with yield').split(' '))

export type Paint = '' | 'note' | 'text' | 'number' | 'word'
/** What to show in which colour. */
export function paint(code: readonly Piece[]): [Paint, string][] {
  return code.flatMap(([kind, text]): [Paint, string][] => {
    if (kind) return [[kind === 1 ? 'note' : 'text', text]]
    const out: [Paint, string][] = []
    let plain = ''
    for (const part of text.split(/(\b\w+\b)/)) {
      const as = /^\d/.test(part) ? 'number' : KEYWORDS.has(part) ? 'word' : ''
      if (!as) { plain += part; continue }
      if (plain) out.push(['', plain])
      plain = ''
      out.push([as, part])
    }
    if (plain) out.push(['', plain])
    return out
  })
}
