import { comp, darken, lighten } from '@/core'

export const SLogo = comp.div(({ theme }) => ({
  ff: 'logo',
  fs: '4.4rem',
  lh: 0.75,
  
  span: {
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },

  ":nth-of-type(1)": {
    bgi: `linear-gradient(to bottom, ${lighten(theme.colors.secondaryDark, 10)} 25%, ${darken(theme.colors.secondaryDark, 40)} 100%)`
  },

  ":nth-of-type(2)": {
    bgi: `linear-gradient(to bottom, ${lighten(theme.colors.primary, 10)} 25%, ${darken(theme.colors.primary, 40)} 100%)`
  }
}))
