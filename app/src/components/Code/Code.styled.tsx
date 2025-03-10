import { comp, desaturate, mix } from '@/core'

export const SCode = comp.div(({ inline }) => ({
  pos: 'relative',
  bgc: 'grey.90',
  c: 'grey.25',
  ff: 'code',
  fs: '.75rem',
  fw: 500,
  lh: 1.5,
  p: 5,
  bdrs: 4,
  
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

export const SCodeShortcutsToggle = comp.div({
  d: 'flex',
  ai: 'center',
  pos: 'absolute',
  t: '2px',
  r: '2px',
  p: 4,
  bgc: '{rgba(grey.90, .8)}',
  bdrs: 4,
  cur: 'pointer',

  '@media (hover: hover)': {
    '&:hover': {
      'span:after': {
        bgc: '{rgba(grey.25, .5)}',
      }
    }
  }
})

export const SCodeShortcutsCheckbox = comp.span<{ checked?: boolean }>(
  ({ checked }) => ({
    pos: 'relative',
    d: 'flex',
    ai: 'center',
    jc: 'center',
    size: '1rem',
    bd: 'main',
    bdc: 'grey.25',
    bdrs: 2,
    cur: 'pointer',

    '&:after': {
      cont: "''",
      pos: 'absolute',
      size: '66%',
      bgc: checked ? 'grey.25' : 'transparent',
      bdrs: 0
    }
  })
)

export const SCodeEditor = comp.textarea({
  pos: 'absolute',
  ff: 'code',
  t: 0,
  l: 0,
  r: 0,
  b: 0,
  p: 5,
  fs: '.75rem',
  fw: 500,
  lh: 1.5,
  c: 'white',
  bgc: 'transparent',
  '-webkit-text-fill-color': 'transparent',
  resize: 'none',
  of: 'hidden',
  
  '&:focus': {
    bd: 'main',
    bdc: 'grey.70',
    bdrs: 4,
  }
})

export const SCodeErr = comp.p(({ theme }) => ({
  ta: 'right',
  m: 4,
  b: 0,
  r: 0,
  maw: '60%',
  pos: 'absolute',
  ff: 'code',
  fs: '.9em',
  verticalAlign: 'middle',
  color: desaturate(mix('red', theme.colors.secondary, 40), 25),

  '> :not(:last-child)': {
    mr: 2,
  },

  svg: {
    mt: '-.25em'
  }
}))

