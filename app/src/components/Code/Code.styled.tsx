import { comp } from '@/core'

export const SCode = comp.div(({ inline }) => ({
  pos: 'relative',
  bgc: 'grey.90',
  c: 'grey.25',
  fs: '.75rem',
  fw: 500,
  lh: 1.5,
  p: 5,
  bdrs: 4,
  
  pre: {
    ff: 'code',
    of: 'auto',
  },

  ...(inline && {
    d: 'inline-flex',
    p: 1,
    bdrs: 2,
  })
}))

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
      size: '50%',
      bgc: checked ? 'grey.25' : 'transparent',
      bdrs: 1
    }
  })
)

export const SCodeShortcutsToggle = comp.div({
  d: 'flex',
  ai: 'center',
  pos: 'absolute',
  t: 0,
  r: 0,
  p: 4,
  bgc: '[rgba(grey.90, .8)]',
  bdrs: 4,
  cur: 'pointer',

  '@media (hover: hover)': {
    '&:hover': {
      'span:after': {
        bgc: '[rgba(grey.25, .5)]',
      }
    }
  }
})