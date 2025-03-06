import { comp } from "@/core"

export const Button = comp.button(({ theme }) => ({
  d: 'inline-flex',
  px: 4,
  py: 2,
  c: 'grey.25',
  bgc: 'grey.90',
  bs: `0px 0px 10px 5px ${theme.colors.grey['96']}`,
  bdrs: 4,
  cur: 'pointer',
  us: 'none',

  '*': {
    trs: 'all .4s ease',
  },
  
  '@media (hover: hover)': {
    '&:not(:hover)': {
      filter: 'saturate(0.5)'
    }
  }
}))