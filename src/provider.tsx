import { createContext, type PropsWithChildren, useMemo } from 'react'
import deepmerge from 'deepmerge'
import { DefaultTheme } from './theme'
import type { Comps, InternalTheme } from './types'

interface ThemeContextProps {
  theme: InternalTheme
  comps?: Comps
}

export const ThemeContext = createContext<ThemeContextProps>({ theme: DefaultTheme })

export const CSSProvider = ({ children, theme, comps }: ThemeContextProps & PropsWithChildren) => {
  const mergedTheme = useMemo(() => deepmerge(DefaultTheme, theme, { arrayMerge: (dest, target) => target }), [theme])

  return (
    <ThemeContext.Provider value={{ theme: mergedTheme, comps: comps || {} }}>
      { children }
    </ThemeContext.Provider>
  )
}
