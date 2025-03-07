import { comp } from '@/core'

export const SCode = comp.div(({ inline }) => ({
  pos: 'relative',
  bgc: 'grey.90',
  c: 'grey.25',
  fs: '.75rem',
  fw: 500,
  lh: 1.5,
  p: 4,
  bdrs: 4,
  
  pre: {
    ff: 'code',
    of: 'auto',

    ...(!inline && {
      pr: '[space(32)]',
    }),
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
    w: '1rem',
    h: '1rem',
    bd: 'main',
    bdc: 'primary',
    bdrs: '100%',
    cur: 'pointer',

    '&:after': {
      cont: "''",
      pos: 'absolute',
      w: '50%',
      h: '50%',
      bgc: checked ? 'primary' : 'transparent',
      bdrs: '100%'
    }
  })
)

export const SCodeShortcutsToggle = comp.div({
  d: 'flex',
  ai: 'center',
  pos: 'absolute',
  t: 0,
  r: 0,
  py: 3,
  px: 4,
  bgc: '[rgba(grey.88, .8)]',
  bdblrs: 4,
  bdtrrs: 4,
  cur: 'pointer',

  '@media (hover: hover)': {
    '&:hover': {
      'span:after': {
        bgc: '[rgba(primary, .5)]',
      }
    }
  }
})