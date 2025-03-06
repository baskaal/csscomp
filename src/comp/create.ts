import { createElement, FC, forwardRef, PropsWithChildren, useContext } from "react"
import ShortUniqueId from "short-unique-id"
import { ThemeContext } from "../provider"
import { inject } from "../inject"
import { transform } from "../transform"
import { CssStyleDefs } from "../types"
import { CssCompElementProps } from "."

export type CssCompCreate = (styles: CssStyleDefs, tag: string) => FC<PropsWithChildren & CssCompElementProps<unknown> & unknown>

export const create: CssCompCreate = (styles, tag) => {
  return forwardRef((props, ref) => {
    const id = new ShortUniqueId({ length: 20, dictionary: 'alpha' }).rnd()
    const { theme } = useContext(ThemeContext)
    const css = transform(styles, { ...props, theme }, id)
    inject(css)

    return createElement(props.as || tag, { ...props, ref, className: id })
  })
}