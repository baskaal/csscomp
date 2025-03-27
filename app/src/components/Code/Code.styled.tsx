import { comp, desaturate, mix } from '@/core'

export const SCode = comp.div(({ inline }) => ({
  pos: 'relative',
  p: 5,
  bgc: 'grey.90',
  bdrs: 4,
  c: 'grey.25',
  fs: '.75rem',
  ff: 'code',
  fw: 500,
  lh: 1.5,

  pre: {
    ff: 'inherit',
    of: 'auto',
  },

  ...(inline && {
    d: 'inline-flex',
    p: 1,
    bdrs: 2,
  })
}))

export const SCodeEditor = comp.textarea({
  pos: 'absolute',
  t: 0,
  b: 0,
  l: 0,
  r: 0,
  p: 5,
  bgc: 'transparent',
  c: 'white',
  fs: '.75rem',
  ff: 'code',
  fw: 500,
  lh: 1.5,
  of: 'hidden',
  resize: 'none',
  '-webkit-text-fill-color': 'transparent',

  '&:focus': {
    bd: 'main',
    bdc: 'grey.70',
    bdrs: 4,
  }
})

export const SCodeErr = comp.p(({ theme }) => ({
  pos: 'absolute',
  d: 'flex',
  ai: 'center',
  gap: 2,
  b: 0,
  r: 0,
  maw: '60%',
  m: 4,
  color: desaturate(mix('red', theme.colors.secondary, 40), 25),
  fs: '.9em',
  ff: 'code',
  ta: 'right',
  verticalAlign: 'middle',

  svg: {
    mt: '-.25em'
  }
}))
