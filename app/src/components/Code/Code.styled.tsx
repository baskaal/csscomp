import { comp } from '@/core'

export const SCode = comp.div(({ inline }) => ({
  bgc: 'grey.90',
  fs: '.75em',
  ff: 'code',
  fw: 500,
  of: 'hidden',
  bdrs: '.25rem',

  'pre, code': {
    m: '0 !important',
    ff: 'code',
  },

  ...(inline && {
    d: 'inline-flex',
    bgc: 'grey.85',
    bdrs: '.25rem',

    '*': {
      c: 'white',
    },

    pre: {
      py: '.1rem !important',
      px: '.35rem !important',
    }
  })
}))
