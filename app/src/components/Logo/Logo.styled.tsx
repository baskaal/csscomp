import { comp } from '@/core'

export const SLogo = comp.div<{ animId: string }>(({ animId }) => ({
  fs: '4.4rem',
  ff: 'title',
  lh: 0.75,
  letterSpacing: '-3px',

  span: {
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },

  ':nth-of-type(1)': {
    fw: 'bold',
    anim: `${animId} 2s ease-in-out infinite alternate`
  },

  ':nth-of-type(2)': {
    anim: `${animId} 2s -2s ease-in-out infinite alternate`
  }
}))
