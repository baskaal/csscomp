/* eslint sort-keys-custom-order/object-keys: off */
import { times } from 'lodash'
import { colors } from './colors'
import type { CssInternalTheme } from '@/core'

// 8pt grid / 2
const space = times(20, (i) => `${((8 / 16) / 2) * (i + 1)}rem`).reduce((acc, val, index) => ({ ...acc, [index + 1]: val }), {})
const radii = times(8, (i) => `${.125 * (i + 1)}rem`).reduce((acc, val, index) => ({ ...acc, [index + 1]: val }), {})
const durations = times(8, (i) => `${.25 * (i + 1)}s`).reduce((acc, val, index) => ({ ...acc, [index + 1]: val }), {})

export const DefaultTheme: CssInternalTheme = {
  fonts: { base: "'Noto Sans', sans-serif", title: "'Noto Sans', sans-serif", code: "'Fira Code', sans-serif" },
  fontSizes: { xs: '0.75em',  s: '0.9em', m: '1em', l: '1.1em' },
  borders: { main: '1px solid', thick: '2px solid' },
  colors,
  space,
  radii,
  durations,
  breakpoints: ['320px', '480px', '768px', '1024px', '1200px'],
}
