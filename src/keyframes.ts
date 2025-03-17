import ShortUniqueId from 'short-unique-id'

import type { CssKeyframes } from './types'

import { inject, transform } from './'

export const keyframes = (keyframes: CssKeyframes): string => {
  const id = new ShortUniqueId({ length: 20, dictionary: 'alpha' }).rnd()
  const css = `@keyframes ${id} {${transform([keyframes])}}`
    // Note: removing linebreaks prevents injection error
    .replaceAll('\n', '')

  inject(css)

  return id
}
