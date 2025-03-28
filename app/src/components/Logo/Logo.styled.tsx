import { comp } from '@/core'

export const SLogo = comp.div({
  fs: '4.4rem',
  ff: 'title',
  lh: 0.75,
  letterSpacing: '-3px',

  span: {
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },

  ':nth-of-type(1)': {
    bgc: 'secondary',
    fw: 'bold'
  },

  ':nth-of-type(2)': {
    bgc: 'primary'
  }
})
