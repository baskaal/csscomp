import { omit } from 'lodash-es'
import hash from 'string-hash'

import { CssStyleDef, inject, transform, useCSS } from '@/core'

export type CssGlobal = <Props>(style: CssStyleDef<Props>) => (props: Props & { css?: CssStyleDef<Props> }) => null

export const css: CssGlobal = (style) => {
  return (props) => {
    const { theme } = useCSS()
    const hashProps = omit(props, ['children', 'className'])
    const id = `${hash(JSON.stringify({ style, props: hashProps }))}`
    const css = transform([style], { ...props, theme })
    inject(css, id)

    return null
  }
}
