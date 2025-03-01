import { css } from '@/core'

export const RootStyle = css(({ theme }) => ({
  '*': {
    boxSizing: 'border-box'
  },

  ':root': {
    minHeight: '100%',
    backgroundColor: 'white',
    fontSize: theme.rootFontSizes,
    scrollBehavior: 'smooth',
    MozOsxFontSmoothing: 'grayscale',
    WebkitFontSmoothing: 'antialiased',
  }
}))
