import { comp } from "@/core"

export const SSection = comp.div({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  pt: '10rem',
  lineHeight: 1.75
})

export const SSectionBody = comp.div({
  display: 'flex',
  flexDirection: 'column',

  ul: {
    '> *': {
      pos: 'relative',
      pl: '1rem',
  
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
      mt: 2
    }
  },

  '> * + *': {
    mt: 8
  }
})