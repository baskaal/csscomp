import { comp } from '@/core'

export const Button = comp.button({
  d: 'inline-flex',
  py: 2,
  px: 4,
  bgc: 'grey.90',
  bdrs: 4,
  c: 'grey.25',
  trns: 'all .4s ease',
  cur: 'pointer',
  us: 'none',

  '@media (hover: hover)': {
    '&:not(:hover)': {
      filter: 'saturate(0.5)'
    }
  }
})
