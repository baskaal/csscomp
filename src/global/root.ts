import { css } from '@/core'

export const RootStyle = css<{ rootFontSizes: string[] }>(({ rootFontSizes }) => ({
  '*': {
    boxSizing: 'border-box'
  },

  ':root': {
    minHeight: '100%',
    backgroundColor: 'white',
    fontSize: rootFontSizes || '16px',
    scrollBehavior: 'smooth',
    '-webkit-font-smoothing': 'antialiased',
    '-moz-osx-font-smoothing': 'grayscale',
  }
}))
