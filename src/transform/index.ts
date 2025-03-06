import { prefix } from 'inline-style-prefixer'
import { CssInternalTheme, CssStyleDefs } from '../types'
import { flatten } from './flatten'
import { stringify } from './stringify'
import { merge } from './merge'
import { CssCompElementProps } from '../comp'

type CssTransform = <Props>(styles: CssStyleDefs, props?: { theme: CssInternalTheme } & CssCompElementProps<Props>, id?: string) => string

export const transform: CssTransform = (styles, props, id) => {
  const merged = merge(styles, props)
  const flattened = flatten(merged, id && `.${id}`)
  const prefixed = prefix(flattened)
  const stringified = stringify(prefixed)

  return stringified
}
