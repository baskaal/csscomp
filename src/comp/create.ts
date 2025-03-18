import { createElement, FC, forwardRef, PropsWithChildren } from 'react'
import hash from 'string-hash'

import { CssCompElementProps } from '.'
import { inject } from '../inject'
import { useCSS } from '../provider'
import { transform } from '../transform'
import { CssStyleDefs } from '../types'

export type CssCompCreate<Props> = (styles: CssStyleDefs, tag: string) => FC<CssCompElementProps<Props> & Props & PropsWithChildren>

export const create: CssCompCreate<unknown> = (styles: CssStyleDefs, tag: string) => {
  return forwardRef((props, ref) => {
    const { theme } = useCSS()
    const { children, ...restProps } = props

    const key = JSON.stringify({ styles, props: restProps })
    const id = `cssc-${hash(key)}`

    const css = transform(styles, { ...props, theme }, id)
    inject(css)

    return createElement(props.as || tag, { ...props, ref, className: id })
  })
}
