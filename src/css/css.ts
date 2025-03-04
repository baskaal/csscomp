import { useContext } from "react"
import { ThemeContext, inject, CssStyleDef, transform } from '@/core'

export type CssGlobal = <Props>(style: CssStyleDef<Props>) => (props: { css?: CssStyleDef<Props> } & Props) => null

export const css: CssGlobal = (style) => {
  return (props) => {
    const { theme } = useContext(ThemeContext)
    const css = transform([style], { ...props, theme })
    inject(css)

    return null
  }
}