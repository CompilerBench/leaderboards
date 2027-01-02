/** Every package manager writes its list another way: `csv v1.4.0`, `x@0.5.10`, `aeson-2.1.2.1`, `core/8.2.1`, `csv-1.14.1.jar`. */
export function parcel(line: string): { name: string; version: string } {
  const text = line.trim().replace(/\s+/g, ' ').replace(/\.jar$/, '')
  const [, name = text, version = ''] = /^(@?[^\s@]+?)(?:[\s@]|[-/](?=v?\d))(.*)$/.exec(text) ?? []
  // Seven characters of a commit are enough to find it.
  return { name, version: version.replace(/^\((.*)\)$/, '$1').replace(/\b([\da-f]{7})[\da-f]{5,}\b/g, '$1') }
}
