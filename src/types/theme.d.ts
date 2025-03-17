export interface CssInternalTheme {
  [key: string]: any
  borders: Record<string, string>
  breakpoints: Array<number | string>
  colors: Record<string, CssInternalTheme['colors'] | string>
  durations: Record<string, number | string>
  fonts: Record<string, string>
  fontSizes: Record<string, number | string>
  radii: Record<string, number | string>
  sizes: Record<string, number | string>
  space: Record<string, number | string>
}

export type CssTheme = Partial<CssInternalTheme>
