import deepmerge from 'deepmerge'
import { createContext, Dispatch, type PropsWithChildren, SetStateAction, useContext, useState } from 'react'

import type { CssInternalTheme, CssTheme } from './types'

import { DefaultTheme } from './theme'

interface ThemeContextProps {
  setTheme: Dispatch<SetStateAction<CssInternalTheme>>
  theme: CssInternalTheme
}

export const CSSContext = createContext<ThemeContextProps>({ theme: DefaultTheme, setTheme: () => {} })

export const CSSProvider = (props: PropsWithChildren & { theme?: CssTheme }) => {
  const initialTheme = deepmerge(DefaultTheme, props.theme || {}, { arrayMerge: (dest, target) => target })
  const [theme, setTheme] = useState(initialTheme)

  return (
    <CSSContext.Provider value={{ theme, setTheme }}>
      {props.children}
    </CSSContext.Provider>
  )
}

export const useCSS = () => {
  const context = useContext(CSSContext)
  return context
}
