import { darken, lighten, mix } from '@/core'

const white: string = darken('white', 5)
const black: string = lighten('black', 5)

const green = 'SpringGreen'
const greenLight: string = lighten(green, 12)
const greenDark: string = darken(green, 12)
const coral = 'Coral'
const coralLight: string = lighten(coral, 12)
const coralDark: string = darken(coral, 12)
const purple = 'MediumPurple'
const purpleLight: string = lighten(purple, 12)
const purpleDark: string = darken(purple, 12)

const grey: Record<number, string> = [...Array(100)].map(((n, index) => darken('white', index + 1)))
  .reduce((acc, color, index) => ({ ...acc, [index + 1]: color }), {})

export const colors = {
  white,
  black,
  grey,
  green,
  greenLight,
  greenDark,
  coral,
  coralLight,
  coralDark,
  purple,
  purpleLight,
  purpleDark,
  positive: mix('green', green, 30),
  negative: mix('red', green, 30)
}
