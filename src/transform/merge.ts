import lodash from 'lodash'
import { parse } from './parse'
import { CssInternalTheme, CssStyleDef, CssStyleDefs, CssStyleObject } from '..'

export const merge = <Props>(styles: CssStyleDefs, props?: { theme: CssInternalTheme, css?: CssStyleDef<Props> }): CssStyleObject => {
  let newStyle = {}

  for (const style of [...styles, props?.css]) {
    if (style) {
      const styleObj = lodash.isFunction(style) ? style(props) : style
      newStyle = lodash.merge(newStyle, parse(styleObj, props))
    }
  }

  return newStyle
}
