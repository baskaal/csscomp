import { comp } from "@/core"

export const Button = comp.button(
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
  }
)

export const ButtonOutline = comp(Button)({
  bgc: 'transparent',
  c: 'green',
  bd: 'main',
  bdc: 'green',

  '&:hover': {
    bgc: 'transparent'
  }
})