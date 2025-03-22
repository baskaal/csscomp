import { css } from '@/core'

export const RootStyle = css<{ rootFontSizes: string[] }>(({ rootFontSizes }) => ({
  '*': {
    boxSizing: 'border-box'
  },

  ':root': {
    bgc: 'black',
    fs: rootFontSizes || '16px',
    ff: 'base',
    scrollBehavior: 'smooth',
    '-webkit-font-smoothing': 'antialiased',
    '-moz-osx-font-smoothing': 'grayscale',
  }
}))
