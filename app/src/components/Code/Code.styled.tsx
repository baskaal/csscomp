import { comp } from '@/core'

export const SCode = comp.div(({ inline }) => ({
  ff: 'code',
  fs: '.75em',
  fw: 500,
  bgc: 'grey.90',
  bdrs: '.25rem',
  of: 'auto',

  'code, pre': {
    ff: 'inherit'
  },

  ...(inline && {
    d: 'inline-flex',
    bgc: 'grey.85',

    pre: {
      py: '.1rem !important',
      px: '.4rem !important',
    }
  })
}))
