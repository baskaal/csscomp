import { useContext } from "react"
import { stringify, type Style, ThemeContext, parse, CssFunc, inject } from '@/core'

export const css: CssFunc = (style: Style) => {
  return (props: Record<string, boolean>) => {
    const { theme } = useContext(ThemeContext)
    const parsedStyle = parse(style, { ...props, theme })
    const cssString = stringify(parsedStyle)
    inject(cssString)

    return null
  }
}