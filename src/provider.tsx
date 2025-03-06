import { createContext, type PropsWithChildren } from 'react'
import deepmerge from 'deepmerge'
import { DefaultTheme } from './theme'
import type { CssInternalTheme, CssTheme } from './types'

interface ThemeContextProps {
  theme: CssInternalTheme
}

export const ThemeContext = createContext<ThemeContextProps>({ theme: DefaultTheme })

export const CSSProvider = (props: { theme?: CssTheme } & PropsWithChildren) => {
  const theme = deepmerge(DefaultTheme, props.theme || {}, { arrayMerge: (dest, target) => target })

  return (
    <ThemeContext.Provider value={{ theme }}>
      { props.children }
    </ThemeContext.Provider>
  )
}
