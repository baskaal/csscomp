/* eslint sort-keys-custom-order/object-keys: off */
import { colors } from './colors'
import type { InternalTheme } from '@/core'

export const DefaultTheme: InternalTheme = {
  fonts: {
    base: "'Noto Sans', sans-serif",
    title: "'Noto Sans', sans-serif",
    code: "'Fira Code', sans-serif"
  },
  fontSizes: {
    s: '0.9em',
    m: '1em',
    l: '1.1em'
  },
  colors,
  space: {
    xxxxs: '0.125rem',
    xxxs: '0.25rem',
    xxs: '0.375rem',
    xs: '0.5rem',
    s: '0.75rem',
    m: '1rem',
    l: '1.25rem',
    xl: '1.5rem',
    xxl: '2rem',
    xxxl: '2.5rem'
  },
  sizes: {},
  borders: {
    main: '1px solid',
    thick: '2px solid'
  },
  radii: {
    xs: '0.075rem',
    s: '0.125rem',
    m: '0.25rem',
    l: '0.5rem',
    xl: '1rem'
  },
  durations: {
    s: '0.25s',
    m: '0.50s',
    l: '0.75s'
  },
  breakpoints: [
    '320px',
    '480px',
    '768px',
    '1024px',
    '1200px'
  ],
  rootFontSizes: [
    '14px',
    '16px'
  ],
}
