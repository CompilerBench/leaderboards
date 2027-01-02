import { expect, test } from 'vitest'
import { parcel } from '../src/lib/packages'

test.each([
  ['base64 branch:main 455ca0b70312', 'base64', 'branch:main 455ca0b'],
  ['libgmp-dev:arm64\t2:6.3.0+dfsg-3', 'libgmp-dev:arm64', '2:6.3.0+dfsg-3'],
  ['moonbit-community/NyaCSV@0.3.4', 'moonbit-community/NyaCSV', '0.3.4'],
  ['@types/node     26.6.12', '@types/node', '26.6.12'],
  ['fsharp.data.http/8.2.1', 'fsharp.data.http', '8.2.1'],
  ['base64-bytestring-1.2.1.0', 'base64-bytestring', '1.2.1.0'],
  ['bigints-1.1.0-349bbd40e05f7e859c98b2abe317fe83ff6ffb0e', 'bigints', '1.1.0-349bbd4'],
  ['munit-diff_3-1.2.0.jar', 'munit-diff_3', '1.2.0'],
  ['rbs (4.4.0)', 'rbs', '4.4.0'],
  ['something', 'something', ''],
])('%s', (line, name, version) => expect(parcel(line)).toEqual({ name, version }))
