import { get } from 'lodash'

import { CssInternalTheme, darken, desaturate, lighten, mix, rgba, saturate, space } from '@/core'

export const FUNCTIONS: Record<string, { func: Function, themeKeys?: string[] }> = {
  lighten: { func: lighten, themeKeys: ['colors'] },
  darken: { func: darken, themeKeys: ['colors'] },
  saturate: { func: saturate, themeKeys: ['colors'] },
  desaturate: { func: desaturate, themeKeys: ['colors'] },
  rgba: { func: rgba, themeKeys: ['colors'] },
  mix: { func: mix, themeKeys: ['colors'] },
  space: { func: space }
}

// example: {rgba(rgb(255, 0, 0), .25)}
export const mutateValue = (value: string, props?: { theme: CssInternalTheme }): string => {
  // get function name: {<...>(rgb(255, 0, 0), .25)}
  const name = value.match(/\{([^]*?)\(/)?.[1]
  if (!name) return value

  // define function
  const func = FUNCTIONS[name]?.func
  if (!func) return value

  // get params string: {rgba(<...>)}
  const paramString = value.match(/(?<=\()(.*?)+(?=\))/)?.[0]
  if (!paramString) return value

  // split params by comma (only inside the outer paranthesis)
  let params = paramString.split(/[,](?=(?:[^)]*\([^(]*\))*[^()]*$)+/g)
  if (!params?.length) return value

  // map theme values
  const themeKeys = FUNCTIONS[name].themeKeys
  if (themeKeys?.length) {
    params = params.map((param) => themeKeys.map((themeKey) => get(props?.theme[themeKey], param)).find((value) => value !== undefined) || param)
  }

  // call mutation with theme values
  return value.replace(/\{([^]*?)\}/, func(...params)) || value
}
