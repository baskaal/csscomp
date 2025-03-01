import { comp } from '@/core'

export const SHomeMenu = comp.div({
  display: 'flex',
  justifyContent: 'center',
  margin: 'm',

  '> *': {
    fontWeight: 'bold'
  },

  '> * + *': {
    '&:before': {
      marginX: 'm',
      borderColor: 'green',
      borderLeft: 'thick',
      content: '""'
    }
  }
})

export const SHome = comp.div({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100vh',
  overflow: 'hidden'
})
