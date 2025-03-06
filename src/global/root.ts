import { css } from '@/core'

export const RootStyle = css<{ rootFontSizes: string[] }>(({ rootFontSizes }) => ({
  '*': {
    boxSizing: 'border-box'
  },

  ':root': {
    ff: 'base',
    fs: rootFontSizes || '16px',
    bgc: 'black',
    scrollBehavior: 'smooth',
    '-webkit-font-smoothing': 'antialiased',
    '-moz-osx-font-smoothing': 'grayscale',
  }
}))
