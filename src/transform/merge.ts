import { merge as _merge, isFunction } from 'lodash-es'

import { CssCompProps, CssStyleDefs, CssStyleObject } from '..'
import { parse } from './parse'

export const merge = <Props>(
  styles: CssStyleDefs,
  props: CssCompProps<Props, keyof JSX.IntrinsicElements>
): CssStyleObject => {
  let newStyle = {}

  for (const style of [...styles, props.css]) {
    if (style) {
      const styleObj = isFunction(style) ? style(props) : style

      if (styleObj) {
        newStyle = _merge(newStyle, parse(styleObj, props))
      }
    }
  }

  return newStyle
}
