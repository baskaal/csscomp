import { comp } from '@/core'

export const SLogo = comp.div<{ animId: string }>(({ animId }) => ({
  fs: '4.4rem',
  ff: 'logo',
  lh: 0.75,

  span: {
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },

  ':nth-of-type(1)': {
    anim: `${animId} 2s ease-in-out infinite alternate`
  },

  ':nth-of-type(2)': {
    anim: `${animId} 2s -2s ease-in-out infinite alternate`
  }
}))
