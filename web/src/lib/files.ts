/** The script tag this page came from. It is only known while the script first runs. Its data- attributes say where the other files are. */
const self = typeof document === 'undefined' ? null : (document.currentScript as HTMLScriptElement | null)

/** Runs one more of our scripts. A script tag also works from disk, where fetch() doesn't. False means it could not be had. */
export function run(file: string): Promise<boolean> {
  return new Promise((done) => {
    const tag = document.createElement('script')
    tag.src = file
    tag.onload = () => done(true)
    tag.onerror = () => {
      tag.remove()
      done(false)
    }
    document.head.append(tag)
  })
}
/** Where a file is, with its hash. A star in it stands for a name. */
export const find = (what: 'sound' | 'words' | 'code' | 'colours', name = '') => (self?.dataset[what] ?? '').replace('*', name)
