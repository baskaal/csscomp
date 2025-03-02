import { useContext } from "react"
import { stringify, ThemeContext, CssFunc, inject, merge } from '@/core'

export const css: CssFunc = (style) => {
  return (props) => {
    const { theme } = useContext(ThemeContext)
    const merged = merge([style], { ...props, theme })
    const stringified = stringify(merged)
    inject(stringified)

    return null
  }
}