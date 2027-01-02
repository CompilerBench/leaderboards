import { parse } from 'gpu-lexer'

// A classic script of its own. Nobody downloads the model before they open a program, and only if their browser can run it.
;(window as { CompilerBenchColours?: unknown }).CompilerBenchColours = parse
