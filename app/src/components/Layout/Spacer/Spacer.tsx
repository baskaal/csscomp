import { comp } from "@/core"

export const Spacer = comp.div<{ gutter: number, direction?: 'column' | 'row' }>(({ gutter = 4, direction = 'column' }) => ({
  d: 'flex',
  fxd: direction,
  ...(direction === 'row' ? { ai: 'center' } : { jc: 'center' }),

  '> * + *': {
    ...(direction === 'row' ? { ml: gutter } : { mt: gutter  })
  }
}))