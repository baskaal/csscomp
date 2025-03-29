import hash from 'string-hash'

import { CssKeyframes, inject, merge, transform, useCSS } from '@/core'

export const useKeyframes = (keyframes: CssKeyframes): string => {
  const { theme } = useCSS()
  const merged = merge([keyframes], { theme })
  const id = `cssc-${hash(JSON.stringify(merged))}`

  const css = `@keyframes ${id} {${transform(merged, id)}}`
    // Note: removing newlines prevents injection error
    .replaceAll('\n', '')

  inject(css, id)

  return id
}
