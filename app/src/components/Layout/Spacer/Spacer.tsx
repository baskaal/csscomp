import { comp } from '@/core'

export const Spacer = comp.div<{ direction?: 'column' | 'row'; gutter: number, }>(({ direction = 'column', gutter = 4 }) => ({
  d: 'flex',
  fxd: direction,
  ...(direction === 'column'
    ? {
        jc: 'center'
      }
    : {
        ai: 'center'
      }),

  '> :not(:last-child)': {
    ...(direction === 'column'
      ? {
          mb: gutter
        }
      : {
          mr: gutter
        })
  }
}))
