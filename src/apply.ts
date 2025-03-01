import { merge } from 'lodash'
import { parse, type Style, type StyleProps } from '.'
import type * as CSS from 'csstype'

export const apply = (props: StyleProps, defaults: Style): CSS.Properties => {
  let style = {}

  // Apply defaults
  if (defaults) { style = merge(style, parse(defaults, props)) }

  // Apply inline styling
  if (props.css) { style = merge(style, parse(props.css, props)) }

  return style
}
