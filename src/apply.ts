import { merge } from 'lodash'
import { parse, parseVariants, type Style, type StyleProps, type StyleVariants } from '.'
import type * as CSS from 'csstype'

export const apply = (props: StyleProps, defaults?: Style, variants?: StyleVariants, sref?: string): CSS.Properties => {
  let style = {}

  // Apply defaults
  if (defaults) { style = merge(style, parse(defaults, props)) }

  // Apply variants
  if (variants) { style = merge(style, parseVariants(variants, props)) }

  // Get component styles from theme
  const compConfig = (props.comps?.[props.sref ?? sref ?? '']) ?? {}

  // Apply defaults from theme
  if (compConfig.defaults) { style = merge(style, parse(compConfig.defaults, props)) }

  // Apply variants from theme
  if (compConfig.variants) { console.log(compConfig.variants); style = merge(style, parseVariants(compConfig.variants, props)) }

  // Apply inline styling
  if (props.css) { style = merge(style, parse(props.css, props)) }

  return style
}
