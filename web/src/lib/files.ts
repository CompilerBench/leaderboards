/** The script tag this page came from. It is only known while the script first runs. Its data- attributes say where the other files are. */
const self = typeof document === 'undefined' ? null : (document.currentScript as HTMLScriptElement | null)
/** Where the site starts, as a whole address. Pages lie in folders and change their address without loading, so nothing may be relative to the page. */
export const ROOT = self ? new URL('../', self.src).href : typeof window === 'undefined' ? '' : new URL('/', window.location.href).href

/** Runs one more of our scripts. A script tag also works from disk, where fetch() doesn't. False means it could not be had. */
export function run(file: string): Promise<boolean> {
  return new Promise((done) => {
    if (!file) return done(false)
    const tag = document.createElement('script')
    tag.src = new URL(file, ROOT).href
    tag.onload = () => done(true)
    tag.onerror = () => {
      tag.remove()
      done(false)
    }
    document.head.append(tag)
  })
}
/** Where a file is from ROOT, with its hash. A star in it stands for a name. */
export const find = (what: 'ring' | 'sound' | 'words' | 'code' | 'colours', name = '') => (self?.dataset[what] ?? '').replace('*', name)
