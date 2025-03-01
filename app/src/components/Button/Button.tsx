import { comp } from "@/core"

export const SButton = comp.button(
  {
    d: 'inline-flex',
    ai: 'center',
    jc: 'center',
    miw: '8rem',
    p: 's',
    bgc: 'greenDark',
    bdrs: '3rem',
    c: 'black',
    fw: 'bold',
    ttf: 'uppercase',
    trs: 'all .3s ease',
    cur: 'pointer',

    '&:hover': {
      bgc: 'green'
    },

    '> * + *': {
      ml: 'xxs'
    }
  },
  {
    outline: {
      bgc: 'transparent',
      bd: 'main',
      bdc: 'green',
      c: 'green',

      '&:hover': {
        bgc: 'greenDark',
        bdc: 'greenDark',
        c: 'white'
      }
    },
    coral: {
      bgc: 'coral',
      bdc: 'coral',

      '&:hover': {
        bgc: 'coralDark',
        bdc: 'coralDark'
      }
    }
  },
  'Button'
)

export const Button = ({ ...props }) => {
  return <SButton {...props} />
}