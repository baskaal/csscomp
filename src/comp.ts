import { createElement, forwardRef, useContext } from 'react'
import { stringify, apply, type Style, ThemeContext, TAGS, CssComps, inject, CssComp } from '@/core'
import ShortUniqueId from 'short-unique-id'

const create = (defaults: any, key: string) => {
  return forwardRef((props, ref) => {
    const id = new ShortUniqueId({ length: 20, dictionary: 'alpha' }).rnd()
    const { theme } = useContext(ThemeContext)
    const style = apply({ ...props, theme }, defaults)
    const cssString = stringify(style, id)
    inject(cssString)

    return createElement(key, { ...props, ref, className: id })
  })
}

export const comp: any = Object.assign(
  (baseComp: CssComp) => {
    return (defaults?: Style) => {
      return create({ ...baseComp.defaults, ...defaults }, baseComp.key)
    }
  },
  TAGS.reduce((acc: CssComps, key: typeof TAGS[number]) => ({
    ...acc,
    [key]: (defaults?: Style) => {
      return Object.assign(create(defaults, key), { defaults, key })
    }
  }), {} as CssComps)
)
