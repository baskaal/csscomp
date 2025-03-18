import { prefix } from 'inline-style-prefixer'

import { CssStyleDefs, CssCompProps } from '../types'
import { flatten } from './flatten'
import { merge } from './merge'
import { stringify } from './stringify'

export const transform = <Props>(
  styles: CssStyleDefs, 
  props?: CssCompProps<Props, keyof JSX.IntrinsicElements>, 
  id?: string
) => {
  const merged = merge(styles, props)
  const flattened = flatten(merged, id && `.${id}`)
  const prefixed = prefix(flattened)
  return stringify(prefixed)
}
