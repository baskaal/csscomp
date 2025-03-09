import { get } from 'lodash'
import { darken, lighten, saturate, desaturate, rgba, mix, space, CssInternalTheme } from '@/core'

export const FUNCTIONS: Partial<Record<keyof CssInternalTheme, Record<string, (...params: any) => string>>> = {
  colors: {
    lighten,
    darken,
    saturate,
    desaturate,
    rgba,
    mix,
  },
  space: {
    space
  }
}

// example: [rgba(rgb(255, 0, 0), .25)]
export const mutateValue = (value: string, themeKey: keyof CssInternalTheme, props?: { theme: CssInternalTheme }): string | null => {
  // get function string: [<...>(rgb(255, 0, 0), .25)]
  const funcString = value.match(/\{([^]*?)\(/)?.[1] ?? ''
  if (!funcString) return null

  // define function
  const func = FUNCTIONS[themeKey]?.[funcString]
  if (func === undefined) return null

  // get params string: [rgba(<...>)]
  const paramString = value.match(/(?<=\()(.*?)+(?=\))/)?.[0]
  if (!paramString) return null

  // split params by comma (only inside the outer paranthesis)
  const params = paramString.split(/[,](?=(?:[^)]*\([^(]*\))*[^()]*$)+/g) ?? []
  if (!params.length) return null

  // map theme values
  const themeParams: string[] = params.map((param) => (funcString !== 'space' && themeKey && get(props?.theme?.[themeKey], param)) || param)
  if (!themeParams.length) return null

  // call mutation with theme values
  return func(...themeParams)
}
