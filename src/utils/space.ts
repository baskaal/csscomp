export const space = (i: number, base: number = ((8 / 16) / 2), unit: string = 'rem') => {
  return `${base * i}${unit}`;
}