/** Left and right for the program, up and down for the language. In the code the arrows scroll. */
export function steer(e: KeyboardEvent, program: (way: number) => void, language?: (way: number) => void) {
  const way = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key]
  const act = e.key === 'ArrowLeft' || e.key === 'ArrowRight' ? program : language
  if (!way || !act || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.target instanceof Element && e.target.closest('pre,select,input'))) return
  e.preventDefault()
  e.stopPropagation()
  act(way)
}
