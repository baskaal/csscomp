import { comp } from '@/core'

export const Table = comp.table({
  w: '100%',
  mb: 12,
  bgc: 'grey.90',
  bdw: 1,
  bds: 'solid',
  borderCollapse: 'collapse',
  fs: 15,

  td: {
    py: 2,
    px: 4
  },

  tr: {
    bdb: '1px solid',
    bdc: 'grey.80'
  },

  th: {
    p: 4,
    ta: 'left'
  }
})
