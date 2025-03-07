import { comp } from "@/core"

export const Spacer = comp.div<{ gutter: number, direction?: 'column' | 'row' }>(({ gutter = 4, direction = 'column' }) => ({
  d: 'flex',
  fxd: direction,
  ...(direction === 'column' ? {
    jc: 'center'
  } : {
    ai: 'center'
  }),

  '> * + *': {
    ...(direction === 'column' ? {
      mt: gutter
    } : {
      ml: gutter
    })
  }
}))