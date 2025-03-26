import hash from 'string-hash'

import { CssKeyframes, inject, transform, useCSS } from '@/core'

export const useKeyframes = (keyframes: CssKeyframes): { name: string } => {
  const { theme } = useCSS()
  const name = `cssc-${hash(JSON.stringify({ keyframes }))}`

  const css = `@keyframes ${name} {${transform([keyframes], { theme })}}`
    // Note: removing newlines prevents injection error
    .replaceAll('\n', '')

  inject(css, name)

  return {
    name
  }
}
