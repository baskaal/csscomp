import { comp } from "@/core"

export const SSection = comp.div({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  pt: '[space(30)]'
})

export const SSectionBody = comp.div({
  'ul': {
    lh: 1.75,
    mb: 14,

    '> *': {
      pos: 'relative',
      pl: 4,

      '&:after': {
        content: '""',
        pos: 'absolute',
        l: 0,
        t: '.75rem',
        w: '.36rem',
        h: '.36rem',
        m: 'auto',
        bgc: 'grey.40',
        bdrs: '.125rem',
      }
    },

    '> * + *': {
      mt: 4
    }
  }
})