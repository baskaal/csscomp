import { css } from "../css";

export const ResetStyle = css({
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
    'display': 'block',
    'overflow': 'hidden',
    'vertical-align': 'middle'
  },
  'input, button, textarea, select': {
    font: 'inherit',
    border: 'none',
    outline: 'none'
  },
  'p, h1, h2, h3, h4, h5, h6': {
    'overflow-wrap': 'break-word'
  },
  'p': {
    'text-wrap': 'pretty'
  },
  'h1, h2, h3, h4, h5, h6': {
    'text-wrap': 'balance'
  },
  a: {
    'text-decoration': 'none',
    color: 'unset'
  }
})