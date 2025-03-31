import hash from 'string-hash'

import { CssStyleDef, CssStyleFunction, inject, merge, transform, useCSS } from '@/core'

type UseKeyframesReturn<Props, T> = T extends CssStyleFunction<Props>
  ? (props: Props) => string
  : string

export const useKeyframes = <Props>(styleDef: CssStyleDef<Props>): UseKeyframesReturn<Props, typeof styleDef> => {
  const { theme } = useCSS()

  if (typeof styleDef === 'function') {
    return (props: Props) => useKeyframes(styleDef({ ...props, theme })) as string
  }

  const merged = merge([styleDef], { theme })
  const id = `cssk-${hash(JSON.stringify(merged))}`

  // Note: removing newlines prevents injection error
  const css = `@keyframes ${id} {${transform(merged)}}`.replaceAll('\n', '')

  inject(css, id)

  return id
}
