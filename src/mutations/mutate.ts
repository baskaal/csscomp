import { get } from 'lodash'
import { darken, lighten, saturate, desaturate, rgba, mix, space, CssInternalTheme } from '@/core'

export const FUNCTIONS: Partial<Record<keyof CssInternalTheme, Record<string, Function>>> = {
  colors: {
    lighten,
    darken,
    saturate,
    desaturate,
    rgba,
    mix
  },
  space: {
    space
  }
}

// example: [rgba(rgb(255, 0, 0), .25)]
export const mutateValue = (value: string, themeKey: keyof CssInternalTheme, props?: { theme: CssInternalTheme }): string => {
  // get function string: [<...>(rgb(255, 0, 0), .25)]
  const name = value.match(/\{([^]*?)\(/)?.[1]
  if (!name) return value

  // define function
  const func = FUNCTIONS[themeKey]?.[name]
  if (!func) return value

  // get params string: [rgba(<...>)]
  const paramString = value.match(/(?<=\()(.*?)+(?=\))/)?.[0]
  if (!paramString) return value

  // split params by comma (only inside the outer paranthesis)
  const params = paramString.split(/[,](?=(?:[^)]*\([^(]*\))*[^()]*$)+/g)
  if (!params?.length) return value

  // map theme values
  const themeParams: string[] = params.map((param) => name !== 'space' && themeKey && get(props?.theme?.[themeKey], param) || param)
  if (!themeParams.length) return value

  // call mutation with theme values
  return func(...themeParams) || value
}
