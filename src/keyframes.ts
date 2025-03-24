import hash from 'string-hash'

import { CssKeyframes, inject, transform } from '@/core'

// TODO: Find best way to pass theme to transform function here
export const keyframes = (keyframes: CssKeyframes): string => {
  const key = JSON.stringify({ keyframes })
  const id = `cssc-${hash(key)}`

  const css = `@keyframes ${id} {${transform([keyframes])}}`
    // Note: removing linebreaks prevents injection error
    .replaceAll('\n', '')

  inject(css)

  return id
}
