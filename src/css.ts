import hash from 'string-hash'

import { CssStyleDef, inject, merge, transform, useCSS } from '@/core'

export type CssGlobal = <Props>(style: CssStyleDef<Props>) => (props: Props & { css?: CssStyleDef<Props> }) => null

export const css: CssGlobal = (style) => {
  return (props) => {
    const { theme } = useCSS()
    const merged = merge([style], { ...props, theme })
    // Note: id is only used here to prevent duplicate injections
    const id = `${hash(JSON.stringify(merged))}`
    const css = transform(merged)
    inject(css, id)

    return null
  }
}
