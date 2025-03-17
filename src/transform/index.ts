import { prefix } from 'inline-style-prefixer'

import { CssCompElementProps } from '../comp'
import { CssInternalTheme, CssStyleDefs } from '../types'
import { flatten } from './flatten'
import { merge } from './merge'
import { stringify } from './stringify'

type CssTransform = <Props>(styles: CssStyleDefs, props?: CssCompElementProps<Props> & { theme: CssInternalTheme }, id?: string) => string

export const transform: CssTransform = (styles, props, id) => {
  const merged = merge(styles, props)
  const flattened = flatten(merged, id && `.${id}`)
  const prefixed = prefix(flattened)
  const stringified = stringify(prefixed)

  return stringified
}
