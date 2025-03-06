import { comp } from '@/core'

export const SCode = comp.div(({ theme, inline }) => ({
  ff: 'code',
  fs: '.8em',
  c: 'grey.25',
  bgc: 'grey.90',
  lh: 1.5,
  bdrs: 4,
  of: 'auto',
  d: 'flex',

  'pre, code': {
    background: 'none !important',
  },

  ...(!inline && {
    p: 5,

    'pre': {
      pr: '[space(32)]'
    },
  }),

  ...(inline && {
    d: 'inline-flex',
    px: 1,
    py: '.1rem !important',
    pb: '.15rem !important',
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

  '&:hover': {
    'span:after': {
      bgc: '[rgba(primary, .5)]',
    }
  }
})