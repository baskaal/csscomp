import { prefix } from 'inline-style-prefixer'

import { CssStyleObject } from '../types'
import { flatten } from './flatten'
import { stringify } from './stringify'

export * from './merge'

export const transform = (style: CssStyleObject, id?: string) => {
  const flattened = flatten(style, id && `.${id}`)
  const prefixed = prefix(flattened)
  const stringified = stringify(prefixed)

  return stringified
}
