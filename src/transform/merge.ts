import lodash from 'lodash'

import { CssCompProps, CssStyleDefs, CssStyleObject } from '..'
import { parse } from './parse'

export const merge = <Props>(
  styles: CssStyleDefs,
  props?: CssCompProps<Props, keyof JSX.IntrinsicElements>
): CssStyleObject => {
  let newStyle = {}

  for (const style of [...styles, props?.css]) {
    if (style) {
      const styleObj = lodash.isFunction(style) ? style(props) : style

      if (styleObj) {
        newStyle = lodash.merge(newStyle, parse(styleObj, props))
      }
    }
  }

  return newStyle
}
