import deepmerge from 'deepmerge'
import { createContext, useContext, useState, type PropsWithChildren } from 'react'
import type { CssInternalTheme, CssTheme } from './types'
import { DefaultTheme } from './theme'

interface ThemeContextProps {
  setTheme: (theme: CssInternalTheme) => void
  theme: CssInternalTheme
}

const CSSContext = createContext<ThemeContextProps>({ 
  theme: DefaultTheme, 
  setTheme: () => {} 
})

export const CSSProvider = ({ children, theme }: PropsWithChildren & { theme?: CssTheme }) => {
  const initialTheme = deepmerge(DefaultTheme, theme || {}, { 
    arrayMerge: (dest, target) => target 
  })
  const [themeState, setTheme] = useState(initialTheme)

  return (
    <CSSContext.Provider value={{ theme: themeState, setTheme }}>
      {children}
    </CSSContext.Provider>
  )
}

export const useCSS = () => useContext(CSSContext)
