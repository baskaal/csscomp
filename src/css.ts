import { CssStyleDef, inject, transform, useCSS } from '@/core'

export type CssGlobal = <Props>(style: CssStyleDef<Props>) => (props: Props & { css?: CssStyleDef<Props> }) => null

export const css: CssGlobal = (style) => {
  return (props) => {
    const { theme } = useCSS()
    const css = transform([style], { ...props, theme })
    inject(css)

    return null
  }
}
