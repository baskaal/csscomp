import { get } from 'lodash'

import { CssInternalTheme, darken, desaturate, lighten, mix, rgba, saturate, space } from '@/core'

export const FUNCTIONS: Record<string, Function> = {
  lighten,
  darken,
  saturate,
  desaturate,
  rgba,
  mix,
  space
}

// example: [rgba(rgb(255, 0, 0), .25)]
export const mutateValue = (value: string, themeKeys: (keyof CssInternalTheme)[], props?: { theme: CssInternalTheme }): string => {
  // get function string: [<...>(rgb(255, 0, 0), .25)]
  const name = value.match(/\{([^]*?)\(/)?.[1]
  if (!name) return value

  // define function
  const func = FUNCTIONS[name]
  if (!func) return value

  // get params string: [rgba(<...>)]
  const paramString = value.match(/(?<=\()(.*?)+(?=\))/)?.[0]
  if (!paramString) return value

  // split params by comma (only inside the outer paranthesis)
  let params = paramString.split(/[,](?=(?:[^)]*\([^(]*\))*[^()]*$)+/g)
  if (!params?.length) return value

  // map theme values
  if (name !== 'space') {
    params = params.map((param) => themeKeys.map((themeKey) => get(props?.theme[themeKey], param)).find((value) => value !== undefined) || param)
  }

  // call mutation with theme values
  return value.replace(/\{([^]*?)\}/, func(...params)) || value
}
