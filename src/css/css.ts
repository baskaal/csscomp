import { inject, CssStyleDef, transform, useCSS } from '@/core'

export type CssGlobal = <Props>(style: CssStyleDef<Props>) => (props: { css?: CssStyleDef<Props> } & Props) => null

export const css: CssGlobal = (style) => {
  return (props) => {
    const { theme } = useCSS()
    const css = transform([style], { ...props, theme })
    inject(css)

    return null
  }
}