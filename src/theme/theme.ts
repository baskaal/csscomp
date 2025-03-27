/* eslint sort-keys-custom-order/object-keys: off */
import { times } from 'lodash-es'

import { type CssInternalTheme, space } from '@/core'

import { colors } from './colors'

export const DefaultTheme: CssInternalTheme = {
  fonts: {},
  fontSizes: { xs: '0.75em', s: '0.9em', m: '1em', l: '1.1em' },
  borders: { main: '1px solid', thick: '2px solid' },
  colors,
  space: times(20, (i) => space(i + 1)).reduce((acc, val, index) => ({ ...acc, [index + 1]: val }), {}),
  radii: times(8, (i) => space(i + 1, 0.1)).reduce((acc, val, index) => ({ ...acc, [index + 1]: val }), {}),
  durations: times(8, (i) => space(i + 1, 0.25, 's')).reduce((acc, val, index) => ({ ...acc, [index + 1]: val }), {}),
  sizes: {},
  breakpoints: ['768px', '1024px'],
}
