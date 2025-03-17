import lodash from 'lodash'

import { CssInternalTheme, CssStyleDef, CssStyleDefs, CssStyleObject } from '..'
import { parse } from './parse'

export const merge = <Props>(styles: CssStyleDefs, props?: { css?: CssStyleDef<Props>; theme: CssInternalTheme, }): CssStyleObject => {
  let newStyle = {}

  for (const style of [...styles, props?.css]) {
    if (style) {
      const styleObj = lodash.isFunction(style) ? style(props) : style
      newStyle = lodash.merge(newStyle, parse(styleObj, props))
    }
  }

  return newStyle
}
