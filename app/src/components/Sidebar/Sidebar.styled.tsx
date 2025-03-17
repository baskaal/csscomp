import { comp } from '@/core'

export const SSidebar = comp.div(({ isOpen }) => ({
  pos: 'fixed',
  d: 'flex',
  fxd: 'column',
  fxs: 0,
  t: 0,
  b: 0,
  l: 0,
  w: 'sidebar',
  maw: '80%',
  bgc: 'sidebar',
  trns: 'all .3s ease',
  tf: [`translateX(${isOpen ? 0 : -100}%)`, 'translateX(0%)'],
  z: 200,
}))

export const SSidebarToggle = comp.button({
  pos: 'absolute',
  d: ['flex', 'none'],
  ai: 'center',
  jc: 'center',
  t: 0,
  l: '100%',
  m: 5,
  p: 4,
  bgc: 'sidebar',
  bdrs: 4,
  c: 'primaryDark',
  cur: 'pointer',

  svg: {
    size: '1.25rem',
  }
})

export const SSidebarCloser = comp.div({
  pos: 'fixed',
  t: 0,
  b: 0,
  l: 0,
  r: 0,
  bg: '{rgba(black, .75)}',
  cur: 'pointer',
  z: 100
})
