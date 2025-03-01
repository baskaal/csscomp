import { createElement, forwardRef, useContext } from 'react'
import { cssify, apply, type Style, type StyleVariants, ThemeContext, parse, TAGS, CssComps, CssFunc } from '@/core'
import ShortUniqueId from 'short-unique-id'
import { inject } from './inject'

export const css: CssFunc = (style: Style) => {
  return (props: Record<string, boolean>) => {
    const { theme } = useContext(ThemeContext)
    const parsedStyle = parse(style, { ...props, theme })
    const cssString = cssify(parsedStyle)

    inject(cssString)

    return null
  }
}

export const comp: CssComps = TAGS.reduce((acc: CssComps, key: typeof TAGS[number]) => ({
  ...acc,
  [key]: (defaults?: Style, variants?: StyleVariants, sref?: string) => {
    return forwardRef((props, ref) => {
      const id = new ShortUniqueId({ length: 20, dictionary: 'alpha' }).rnd()
      const { theme, comps } = useContext(ThemeContext)
      const style = apply({ ...props, theme, comps }, defaults, variants, sref)
      const cssString = cssify(style, id)

      inject(cssString)

      return createElement(key, { ...props, ref, className: id })
    })
  }
}), {} as CssComps)
