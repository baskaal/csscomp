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

export const SCodeShortcutsToggle = comp.div({
  pos: 'absolute',
  d: 'flex',
  ai: 'center',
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
      pos: 'absolute',
      size: '66%',
      bgc: checked ? 'grey.25' : 'transparent',
      bdrs: 0,
      cont: "''"
    }
  })
)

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
  b: 0,
  r: 0,
  maw: '60%',
  m: 4,
  color: desaturate(mix('red', theme.colors.secondary, 40), 25),
  fs: '.9em',
  ff: 'code',
  ta: 'right',
  verticalAlign: 'middle',

  '> :not(:last-child)': {
    mr: 2,
  },

  svg: {
    mt: '-.25em'
  }
}))
