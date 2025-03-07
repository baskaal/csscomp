import { comp } from "@/core"

export const Button = comp.button(({ theme }) => ({
  d: 'inline-flex',
  c: 'grey.25',
  bdrs: 4,
  px: 4,
  py: 2,
  bgc: 'grey.90',
  cur: 'pointer',
  us: 'none',
  trs: 'all .4s ease',
  
  '@media (hover: hover)': {
    '&:not(:hover)': {
      filter: 'saturate(0.5)'
    }
  }
}))