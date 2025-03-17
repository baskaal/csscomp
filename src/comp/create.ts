import { createElement, FC, forwardRef, PropsWithChildren } from 'react'
import ShortUniqueId from 'short-unique-id'

import { CssCompElementProps } from '.'
import { inject } from '../inject'
import { useCSS } from '../provider'
import { transform } from '../transform'
import { CssStyleDefs } from '../types'

export type CssCompCreate = (styles: CssStyleDefs, tag: string) => FC<CssCompElementProps<unknown> & PropsWithChildren & unknown>

export const create: CssCompCreate = (styles, tag) => {
  return forwardRef((props, ref) => {
    const id = new ShortUniqueId({ length: 20, dictionary: 'alpha' }).rnd()
    const { theme } = useCSS()
    const css = transform(styles, { ...props, theme }, id)
    inject(css)

    return createElement(props.as || tag, { ...props, ref, className: id })
  })
}
