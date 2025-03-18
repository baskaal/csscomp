export const space = (i: number, base = 0.25, unit = 'rem') => 
  `${(base * 100 * i) / 100}${unit}`
