export const space = (i: number, base: number = ((8 / 16) / 2), unit: string = 'rem') => {
  return `${((base * 100) * i) / 100}${unit}`;
}