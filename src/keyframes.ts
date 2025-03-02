import ShortUniqueId from 'short-unique-id'
import { inject, stringify } from './'
import type { CssKeyframes } from './types'

export const keyframes = (keyframes: CssKeyframes): string => {
  const id = new ShortUniqueId({ length: 20, dictionary: 'alpha' }).rnd()
  const css = `@keyframes ${id} {${stringify(keyframes)}}`
    // Note: removing linebreaks prevents injection error
    .replaceAll('\n', '')

  inject(css)

  return id
}
