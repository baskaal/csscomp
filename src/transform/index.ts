import { prefix } from 'inline-style-prefixer'
import { CssInternalTheme, CssStyleDef, CssStyleDefs } from '../types'
import { flatten } from './flatten'
import { stringify } from './stringify'
import { merge } from './merge'

type CssTransform = <Props>(styles: CssStyleDefs, props?: { theme: CssInternalTheme, css?: CssStyleDef<Props> }, id?: string) => string

export const transform: CssTransform = (styles, props, id) => {
  const merged = merge(styles, props)
  const flattened = flatten(merged, id && `.${id}`)
  const prefixed = prefix(flattened)
  const stringified = stringify(prefixed)

  return stringified
}
