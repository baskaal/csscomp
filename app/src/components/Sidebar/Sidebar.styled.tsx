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
  z: 200
}))

export const SSidebarContent = comp.div({
  ofY: 'scroll'
})

export const SSidebarToggle = comp.button({
  pos: 'absolute',
  d: ['flex', undefined, undefined, 'none'],
  ai: 'center',
  jc: 'center',
  t: 0,
  l: '100%',
  m: 5,
  p: 4,
  bgc: 'grey.90',
  c: 'greenDark',
  bdrs: 4,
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
