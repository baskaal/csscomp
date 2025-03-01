import { comp, darken, lighten } from '@/core'

export const SLogo = comp.div(({ theme }) => ({
  ff: 'logo',
  fs: '4.4rem',

  span: {
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },

  ":nth-of-type(1)": {
    bgi: `linear-gradient(to bottom, ${lighten(theme.colors.purple!, 10)} 25%, ${darken(theme.colors.purple!, 50)} 100%)`
  },

  ":nth-of-type(2)": {
    bgi: `linear-gradient(to bottom, ${lighten(theme.colors.green!, 10)} 25%, ${darken(theme.colors.green!, 50)} 100%)`
  }
}))
