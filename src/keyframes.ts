import hash from 'string-hash'

import { CssKeyframes, inject, transform, useCSS } from '@/core'

export const useKeyframes = (keyframes: CssKeyframes): { id: string } => {
  const { theme } = useCSS()
  const id = `cssc-${hash(JSON.stringify({ keyframes }))}`

  const css = `@keyframes ${id} {${transform([keyframes], { theme })}}`
    // Note: removing newlines prevents injection error
    .replaceAll('\n', '')

  inject(css)

  return {
    id
  }
}
