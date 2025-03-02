import lodash from 'lodash'
import { parse, type CssCompProps, CssStyleDefs } from '.'
import type * as CSS from 'csstype'

export const merge = (styles: CssStyleDefs, props: CssCompProps): CSS.Properties => {
  let newStyle = {}

  for (const style of [...styles, props.css]) {
    if (style) {
      newStyle = lodash.merge(newStyle, parse(style, props))
    }
  }

  return newStyle
}
