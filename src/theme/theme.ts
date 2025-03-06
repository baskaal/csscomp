/* eslint sort-keys-custom-order/object-keys: off */
import { times } from 'lodash'
import { colors } from './colors'
import { space, type CssInternalTheme } from '@/core'

export const DefaultTheme: CssInternalTheme = {
  fonts: {},
  fontSizes: { xs: '0.75em',  s: '0.9em', m: '1em', l: '1.1em' },
  borders: { main: '1px solid', thick: '2px solid' },
  colors,
  space: times(20, (i) => space(i + 1)).reduce((acc, val, index) => ({ ...acc, [index + 1]: val }), {}),
  radii: times(8, (i) => space(i + 1, .125)).reduce((acc, val, index) => ({ ...acc, [index + 1]: val }), {}),
  durations: times(8, (i) => space(i + 1, .25, 's')).reduce((acc, val, index) => ({ ...acc, [index + 1]: val }), {}),
  sizes: {},
  breakpoints: ['320px', '480px', '768px', '1024px', '1200px'],
}