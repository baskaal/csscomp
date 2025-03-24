import { darken } from '@/core'

const grey: Record<number, string> = [...Array(100)].map((_n, index) => darken('white', index + 1))
  .reduce((acc, color, index) => ({ ...acc, [index + 1]: color }), {})

export const colors = {
  grey
}
