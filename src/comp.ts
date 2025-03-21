import { createElement, forwardRef } from 'react'
import hash from 'string-hash'

import {
  CssComp,
  CssCompProps,
  CssStyleDef,
  CssStyleDefs,
  CssTags,
  inject,
  TAGS,
  transform,
  useCSS
} from '@/core'

export const create = <P, T extends keyof JSX.IntrinsicElements>(styles: CssStyleDefs, tag: T) => {
  return forwardRef<T, CssCompProps<P, T>>((props, ref) => {
    const { theme } = useCSS()
    const { children, className, ...restProps } = props

    const id = `cssc-${hash(JSON.stringify({ styles, props: restProps }))}`
    const css = transform(styles, { ...restProps, theme }, id)

    inject(css)

    return createElement(props.as || tag, { ...props, ref, className: [id, className].filter(Boolean).join(' ') })
  })
}

const extend = <P, T extends keyof JSX.IntrinsicElements>(baseComp: CssComp<unknown, keyof JSX.IntrinsicElements>) => (style: CssStyleDef<P>): CssComp<P, T> => {
  const { styles, tag } = baseComp

  return Object.assign(create<P, T>([...styles, style], tag), { styles: [...styles, style], tag }) as CssComp<P, T>
}

const tags: CssTags = TAGS.reduce((acc, tag) => ({
  ...acc,
  [tag]: <P>(style: CssStyleDef<P>) => {
    return Object.assign(create<P, typeof tag>([style], tag), { styles: [style], tag })
  }
}), {} as CssTags)

export const comp = Object.assign(extend, tags)
