import { createElement, forwardRef } from 'react'
import hash from 'string-hash'

import { useCSS } from './provider'
import { inject } from './inject'
import { transform } from './transform'
import { TAGS } from './constants'
import { CssStyleDef, CssStyleDefs } from './types'
import { CssCompProps, CssComp, CssTags } from './types/comp'

export const create = <P, T extends keyof JSX.IntrinsicElements>(styles: CssStyleDefs, tag: T) => {
  return forwardRef<T, CssCompProps<P, T>>((props, ref) => {
    const { theme } = useCSS()
    const { children, ...restProps } = props

    const id = `cssc-${hash(JSON.stringify({ styles, props: restProps }))}`
    const css = transform(styles, { ...restProps, theme }, id)
    
    inject(css)

    return createElement(tag || props.as, { ...props, ref, className: id })
  })
}

const tags: CssTags = TAGS.reduce((acc, tag) => ({
  ...acc,
  [tag]: <P>(style: CssStyleDef<P>) => {
    return Object.assign(create<P, typeof tag>([style], tag), { styles: [style], tag })
  }
}), {} as CssTags)

const extend = <P, T extends keyof JSX.IntrinsicElements>({ styles, tag }: { styles: CssStyleDefs; tag: T }) => (style: CssStyleDef<P>): CssComp<P, T> => {
  return Object.assign(create<P, T>([...styles, style], tag), { styles: [...styles, style], tag }) as CssComp<P, T>
}

export const comp = Object.assign(tags, extend)
