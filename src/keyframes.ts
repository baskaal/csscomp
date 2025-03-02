import ShortUniqueId from 'short-unique-id'
import { concat, inject } from './'
import type { CssKeyframes } from './types'

export const keyframes = (keyframes: CssKeyframes): string => {
  const id = new ShortUniqueId({ length: 20, dictionary: 'alpha' }).rnd()
  const css = `@keyframes ${id} {\n${concat(keyframes, 1)}}\n`

  inject(css)

  return id
}
