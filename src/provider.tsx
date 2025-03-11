import { createContext, Dispatch, SetStateAction, useContext, useState, type PropsWithChildren } from 'react'
import deepmerge from 'deepmerge'
import { DefaultTheme } from './theme'
import type { CssInternalTheme, CssTheme } from './types'

interface ThemeContextProps {
  theme: CssInternalTheme
  setTheme?: Dispatch<SetStateAction<CssInternalTheme & { [key: string]: any }>>
}

export const CSSContext = createContext<ThemeContextProps>({ theme: DefaultTheme })

export const CSSProvider = (props: { theme?: CssTheme } & PropsWithChildren) => {
  const initialTheme = deepmerge(DefaultTheme, props.theme || {}, { arrayMerge: (dest, target) => target })
  const [theme, setTheme] = useState(initialTheme)

  return (
    <CSSContext.Provider value={{ theme, setTheme }}>
      { props.children }
    </CSSContext.Provider>
  )
}

export const useCSS = () => {
  const context = useContext(CSSContext)
  return context
}
