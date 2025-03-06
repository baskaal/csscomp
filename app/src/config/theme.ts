import { colors, CssTheme, darken, desaturate, lighten } from "@/core";

export const Theme: CssTheme = {
  fonts: {
    base: "'Noto Sans', sans-serif",
    logo: "'Bebas Neue', sans-serif",
    code: "'Fira Code', sans-serif"
  },
  colors: {
    white: darken('white', 4),
    black: lighten('black', 4),
    primary: 'springgreen',
    primaryLight: lighten('springgreen', 10),
    primaryDark: darken('springgreen', 10),
    secondary: desaturate('plum', 5),
    secondaryLight: desaturate(lighten('plum', 10), 5),
    secondaryDark: desaturate(darken('plum', 10), 20),
    sidebar: colors.grey['90']
  },
  sizes: { sidebar: '280px' }
}