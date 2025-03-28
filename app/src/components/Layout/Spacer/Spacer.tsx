import { comp } from '@/core'

export const Spacer = comp.div<{ direction?: 'column' | 'row'; gap?: number, }>(({ gap = 4, direction = 'column' }) => ({
  d: 'flex',
  fxd: direction,
  gap,

  ...(direction === 'column'
    ? { jc: 'center' }
    : { ai: 'center' }
  )
}))
