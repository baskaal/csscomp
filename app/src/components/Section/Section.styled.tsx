import { comp } from "@/core"

export const SSection = comp.div({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  pt: '7rem',
  lineHeight: 1.75
})

export const SSectionBody = comp.div({
  display: 'flex',
  flexDirection: 'column',

  ul: {
    '> *': {
      pos: 'relative',
      pl: '1rem',
  
      '&:before': {
        content: '""',
        pos: 'absolute',
        d: 'inline-block',
        t: '.75rem',
        l: 0,
        w: '.36rem',
        h: '.36rem',
        m: 'auto',
        bgc: 'grey.40',
        bdrs: '.125rem',
      }
    },

    '> * + *': {
      marginTop: 'm'
    }
  },

  '> * + *': {
    marginTop: 'xl'
  }
})