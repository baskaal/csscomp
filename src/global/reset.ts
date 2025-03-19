import { css } from '@/core'

export const ResetStyle = css({
  p: {
    'text-wrap': 'pretty'
  },
  '*, *::before, *::after': {
    'box-sizing': 'border-box'
  },
  '*': {
    margin: 0,
    padding: 0,
  },
  body: {
    'line-height': 1.5,
    '-webkit-font-smoothing': 'antialiased'
  },
  'img, picture, video, canvas, svg': {
    display: 'block',
    overflow: 'hidden',
    'vertical-align': 'middle'
  },
  'input, button, textarea, select': {
    border: 'none',
    font: 'inherit',
    outline: 'none'
  },
  'p, h1, h2, h3, h4, h5, h6': {
    'overflow-wrap': 'break-word'
  },
  'h1, h2, h3, h4, h5, h6': {
    'text-wrap': 'balance'
  },
  a: {
    color: 'unset',
    'text-decoration': 'none'
  }
})
