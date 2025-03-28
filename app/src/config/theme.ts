import deepmerge from 'deepmerge'
import { sampleSize } from 'lodash-es'
import randomColor from 'randomcolor'

import { colors, CssTheme, darken, DefaultTheme, lighten } from '@/core'

import { CssInternalTheme } from '../../../src/types/theme'

const hues = ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink']
const randomHues = sampleSize(hues, 2)

const primary = randomColor({ hue: randomHues[0], luminosity: 'light' })
const secondary = randomColor({ hue: randomHues[1], luminosity: 'light' })

export const Theme: CssTheme = {
  fonts: {
    base: "'Noto Sans', sans-serif",
    code: "'Fira Code', sans-serif",
    title: "'Quantico', sans-serif"
  },
  colors: {
    white: darken('white', 4),
    black: lighten('black', 4),
    primary,
    primaryLight: lighten(primary, 12),
    primaryDark: darken(primary, 12),
    secondary,
    secondaryLight: lighten(secondary, 12),
    secondaryDark: darken(secondary, 12),
    sidebar: colors.grey[90]
  },
  sizes: { sidebar: '280px' }
}

export const getDocsTheme = () => {
  let theme: CssInternalTheme = deepmerge(Theme, DefaultTheme)
  theme.colors.primary = 'magenta'
  theme.colors.secondary = 'cyan'

  const keysToOmit = [
    'primaryLight',
    'primaryDark',
    'secondaryLight',
    'secondaryDark',
    'sidebar',
    ...[...Array(100)].map((_, i) => (i + 6).toString()),
  ]

  theme = omitDeep(theme, keysToOmit)

  return JSON.stringify(theme, null, 2).replaceAll(/(\s+)("5".+)/ig, '$1$2,$1...')
}

const omitDeep = (obj: any, keysToOmit: string[]): any => {
  if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
    return obj
  }

  const result: any = {}

  for (const [key, value] of Object.entries(obj)) {
    if (!keysToOmit.includes(key)) {
      result[key] = omitDeep(value, keysToOmit)
    }
  }

  return result
}
