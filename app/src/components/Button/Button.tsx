import { comp } from "@/core"

export const Button = comp.button(
  {
    d: 'inline-flex',
    jc: 'center',
    miw: '8rem',
    c: 'grey.25',
    bgc: 'grey.90',
    bdrs: 4,
    trs: 'all .3s ease',
    cur: 'pointer',
    ff: 'code'
  }
)