import { createPaper } from '../page/paper'
import { createStorm } from '../page/storm'
import { createBooth } from './booth'
import { createRing } from './ring'

// A classic script, like the rest of the site, so the page also works straight from disk.
;(window as { CompilerBench3D?: unknown }).CompilerBench3D = { createRing, createBooth, createStorm, createPaper }
