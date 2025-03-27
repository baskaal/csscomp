import deepmerge from 'deepmerge'
import { createContext, type PropsWithChildren, useContext, useState } from 'react'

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

export const CSSProvider = ({ children, theme: inputTheme = {} }: PropsWithChildren & { theme?: CssTheme }) => {
  const [theme, setTheme] = useState(
    deepmerge(DefaultTheme, inputTheme, {
      arrayMerge: (_dest, target) => target
    })
  )

  return (
    <CSSContext.Provider value={{ theme, setTheme }}>
      {children}
    </CSSContext.Provider>
  )
}

export const useCSS = () => useContext(CSSContext)
