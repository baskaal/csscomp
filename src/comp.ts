import { createElement, forwardRef, useContext } from 'react'
import { stringify, merge, ThemeContext, TAGS, CssComp, inject, CssStyleDef, CssStyleDefs, CssComps } from '@/core'
import ShortUniqueId from 'short-unique-id'

const create = (styles: CssStyleDefs, tag: string) => {
  return forwardRef((props, ref) => {
    const id = new ShortUniqueId({ length: 20, dictionary: 'alpha' }).rnd()
    const { theme } = useContext(ThemeContext)
    const merged = merge(styles, { ...props, theme })
    const stringified = stringify(merged, id)
    inject(stringified)

    return createElement(tag, { ...props, ref, className: id })
  })
}

export const comp = Object.assign(
  ({ styles, tag }: CssComp) => {
    return (style?: CssStyleDef): any => {
      styles.push(style)

      return Object.assign(
        create(styles, tag),
        { styles, tag }
      )
    }
  },
  TAGS.reduce((acc, tag) => ({
    ...acc,
    [tag]: (style?: CssStyleDef) => {
      return Object.assign(
        create([style], tag),
        { styles: [style], tag }
      )
    }
  }), {})
) as CssComps