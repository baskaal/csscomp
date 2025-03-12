import { colors } from "../theme"

export interface CssInternalTheme {
  fonts: Record<string, string>
  fontSizes: Record<string, string | number>
  colors: Record<string, string | CssInternalTheme['colors']>
  space: Record<string, string | number>
  borders: Record<string, string>
  radii: Record<string, string | number>
  durations: Record<string, string | number>
  sizes: Record<string, string | number>
  breakpoints: Array<string | number>
  [key: string]: any
}

export type CssTheme = Partial<CssInternalTheme>