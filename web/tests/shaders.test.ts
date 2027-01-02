import { expect, test } from 'vitest'

/** GLSL keeps these for itself. A graphics card refuses the whole shader when one of them is a name, and only says so in the console. */
const TAKEN = ('active asm attribute cast centroid class common double enum extern external filter fixed flat fvec2 fvec3 fvec4 goto half hvec2 hvec3 hvec4 inline input interface invariant layout long namespace noinline output packed partition '
  + 'patch precise public resource sample sampler1D sampler3DRect short sizeof smooth static subroutine superp switch template this typedef union unsigned using volatile').split(' ')
const files = import.meta.glob<string>(['../src/ring/**/*.ts', '../src/page/**/*.ts'], { query: '?raw', import: 'default', eager: true })
/** Every name somebody gives something in the shaders of a file. */
const names = (source: string) => [...source.matchAll(/(`|')((?:(?!\1)[\s\S])*?(?:uniform|varying|attribute|gl_|vec[234]|float)\b(?:(?!\1)[\s\S])*)\1/g)]
  .flatMap(([, , glsl]) => [...glsl!.replaceAll(/\/\/.*/g, '').matchAll(/\b(?:float|int|bool|[iu]?vec[234]|mat[234]|sampler2D)\s+([^;(){}]+)/g)])
  .flatMap(([, said]) => said!.replaceAll(/\([^)]*\)/g, '').split(',').map((one) => /^\s*(\w+)/.exec(one)?.[1] ?? ''))

test('no shader uses a word that GLSL keeps for itself', () => {
  expect(names('`uniform sampler2D s; uniform float first,long; void main(){ float k=1., half=2.; }`')).toEqual(expect.arrayContaining(['s', 'first', 'long', 'k', 'half']))
  let seen = 0
  for (const [path, source] of Object.entries(files)) {
    const all = names(source)
    seen += all.length
    expect(all.filter((name) => TAKEN.includes(name)), path).toEqual([])
  }
  expect(seen).toBeGreaterThan(100)
})
