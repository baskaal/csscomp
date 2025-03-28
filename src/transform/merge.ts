import { merge as _merge, isArray, isFunction } from 'lodash-es'

import { CssCompProps, CssStyleDefs, CssStyleObject } from '..'
import { parse } from './parse'
import { joinTemplate, parseTemplate } from './template'

export const merge = <Props>(
  styles: CssStyleDefs,
  props: CssCompProps<Props, keyof JSX.IntrinsicElements>
): CssStyleObject => {
  let newStyle = {}

  for (let style of [...styles, props.css]) {
    if (!style) continue

    if (typeof style === 'string') {
      try {
        style = parseTemplate(style)
      } catch {
        throw new Error(`[csscomp] Invalid CSS string: ${style}`)
      }
    }

    if (isArray(style) && 'raw' in style) {
      try {
        style = parseTemplate(joinTemplate(style as TemplateStringsArray))
      } catch {
        throw new Error(`[csscomp] Invalid CSS string: ${style[0]}`)
      }
    }

    if (isFunction(style)) {
      style = style(props)
    }

    if (style) {
      newStyle = _merge(newStyle, parse(style, props))
    }
  }

  return newStyle
}
