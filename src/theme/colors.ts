import { darken, lighten } from '@/core'

const white: string = darken('white', 5)
const black: string = lighten('black', 5)
const grey: Record<number, string> = [...Array(100)].map(((n, index) => darken('white', index + 1)))
  .reduce((acc, color, index) => ({ ...acc, [index + 1]: color }), {})

export const colors = {
  white,
  black,
  grey,
  green: 'springgreen',
  greenLight: lighten('springgreen', 12),
  greenDark: darken('springgreen', 12),
  coral: 'coral',
  coralLight: lighten('coral', 12),
  coralDark: darken('coral', 12),
  purple: 'mediumpurple',
  purpleLight: lighten('mediumpurple', 12),
  purpleDark: darken('mediumpurple', 12)
}
