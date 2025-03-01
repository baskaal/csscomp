import { comp } from '@/core'

export const SSidebar = comp.div(({ isOpen }) => ({
  pos: 'fixed',
  d: 'flex',
  fxd: 'column',
  fxs: 0,
  t: 0,
  b: 0,
  l: 0,
  maw: '80%',
  bgc: 'grey.90',
  trs: 'all .3s ease',
  tf: [`translateX(${isOpen ? 0 : -100}%)`, undefined, undefined, 'translateX(0%)'],
  z: 200,

  a: {
    c: 'inherit',
    td: 'none'
  }
}))

export const SSidebarContent = comp.div({
  py: 's',
  px: 'xs',
  ofY: 'scroll'
})

export const SSidebarToggle = comp.button({
  pos: 'absolute',
  d: ['flex', undefined, undefined, 'none'],
  ai: 'center',
  jc: 'center',
  t: 0,
  l: '100%',
  m: 'l',
  p: 's',
  bgc: 'grey.90',
  c: 'greenDark',
  bdrs: 's',
  cur: 'pointer',
})

export const SSidebarCloser = comp.div({
  pos: 'fixed',
  t: 0,
  b: 0,
  l: 0,
  r: 0,
  bgc: 'rgba(black, 0.5)',
  cur: 'pointer',
  z: 100
})
