import type { parse } from 'gpu-lexer'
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
    if (!coming.has(lang)) coming.set(lang, run(import.meta.env.MODE === 'development' ? `assets/code/${lang}.js` : find('code', lang)))
    await coming.get(lang)
    coming.delete(lang)
  }
  return shelf()[lang]?.[job] ?? null
}

/** Words that many languages keep for themselves. One list for everybody, for browsers without WebGPU and for words the model has no colour for. */
const KEYWORDS = new Set(('abstract alias and as assert async await begin bool break byte case catch char class const constexpr continue data def defer defn delete do double else elif elsif end ensure enum exception export extends '
  + 'extern false final finally float fn for foreach from fun func function if impl implements import in include inline int interface is lambda let loop macro match mod module mut namespace new nil none null object of open operator '
  + 'or override package private proc protected pub public raise record rec ref require rescue return sealed self static struct super switch template then this throw throws trait true try type typedef typename typeof uint union unless '
  + 'unsafe unsigned until use using val var virtual void when where while with yield').split(' '))

export type Paint = '' | 'note' | 'text' | 'number' | 'word' | 'kind' | 'call' | 'fixed' | 'sign'
/** The code word by word, each with its colour. The space between words is a piece of its own, and no word goes over a line's end. */
export function paint(code: readonly Piece[]): [Paint, string][] {
  return code.flatMap(([kind, text]): [Paint, string][] => {
    if (kind) return text.split(/(\s*\n\s*)/).filter(Boolean).map((part) => [part.trim() ? (kind === 1 ? 'note' : 'text') : '', part])
    return text.split(/(\s+|\b\w+\b)/).filter(Boolean).map((part) => [/^\d/.test(part) ? 'number' : KEYWORDS.has(part) ? 'word' : '', part])
  })
}

/** What the model calls them, and what we do. It also guesses at comments and texts, but engine/snippets.py knows those for sure. */
const PAINTS: Record<string, Paint> = { number: 'number', keyword: 'word', type: 'kind', function: 'call', constant: 'fixed', operator: 'sign' }
const kit = window as { CompilerBenchColours?: typeof parse }
let model: Promise<typeof parse | null> | null = null

/**
 * The same pieces with more colours. gpu-lexer is one small model for every language, so a new language needs nothing from us.
 * It runs on the graphics card. Null when this browser can't do that.
 */
export async function colour(code: readonly Piece[]): Promise<[Paint, string][] | null> {
  if (!('gpu' in navigator)) return null
  model ??= kit.CompilerBenchColours ? Promise.resolve(kit.CompilerBenchColours) : (import.meta.env.MODE === 'development' ? import('../colours') : run(find('colours'))).then(() => kit.CompilerBenchColours ?? null)
  const parse = await model
  try {
    const spans = await parse?.(code.map(([, text]) => text).join(''))
    return spans ? blend(paint(code), spans) : null
  } catch {
    model = Promise.resolve(null) // no graphics card to be had, and there won't be one in a minute either
    return null
  }
}

/** Takes the model's colours for everything that isn't a comment, a text or a number already. */
function blend(plain: [Paint, string][], spans: Awaited<ReturnType<typeof parse>>): [Paint, string][] {
  const out: [Paint, string][] = []
  let [at, n] = [0, 0]
  for (const [as, text] of plain) {
    const end = at + text.length
    if (!text.trim() || (as && as !== 'word')) out.push([as, text])
    else {
      for (let from = at; from < end;) {
        while (n < spans.length - 1 && spans[n]!.end <= from) n++
        const to = n < spans.length && spans[n]!.end > from ? Math.min(end, spans[n]!.end) : end
        out.push([PAINTS[spans[n]?.type ?? ''] ?? as, text.slice(from - at, to - at)])
        from = to
      }
    }
    at = end
  }
  return out
}
