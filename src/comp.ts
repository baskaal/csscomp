import { createElement, forwardRef } from 'react'
import hash from 'string-hash'

import {
  CssComp,
  CssCompFunction,
  CssCompProps,
  CssStyleDef,
  CssStyleDefs,
  CssTags,
  inject,
  merge,
  TAGS,
  transform,
  useCSS
} from '@/core'

export const create = (style: CssStyleDefs, tag: keyof JSX.IntrinsicElements): CssCompFunction<any, any> => {
  return forwardRef((props: CssCompProps<any, any>, ref) => {
    const { theme } = useCSS()
    const merged = merge(style, { ...props, theme })
    const id = `cssc-${hash(JSON.stringify(merged))}`
    const css = transform(merged, id)
    inject(css, id)

    return createElement(props.as || tag, { ...props, ref, className: [id, props.className].filter(Boolean).join(' ') })
  })
}

const extend = <P>(baseComp: CssComp<any, any>) => (style: CssStyleDef<P>): CssComp<P> => {
  const { styles, tag } = baseComp

  return Object.assign(
    create([...styles, style], tag),
    { styles: [...styles, style], tag }
  )
}

const tags: CssTags = TAGS.reduce((acc, tag) => ({
  ...acc,
  [tag]: ((style) => {
    return Object.assign(
      create([style], tag),
      { styles: [style], tag }
    )
  }) as CssTags[typeof tag]
}), {} as CssTags)

export const comp = Object.assign(extend, tags)
