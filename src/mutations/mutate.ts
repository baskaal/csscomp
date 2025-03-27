import { get } from 'lodash-es'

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

export const mutateValue = (value: string, props: { theme: CssInternalTheme }): string => {
  const name = value.match(/\{([^]*?)\(/)?.[1]
  if (!name) return value

  const func = FUNCTIONS[name]?.func
  if (!func) return value

  const paramString = value.match(/(?<=\()(.*?)+(?=\))/)?.[0]
  if (!paramString) return value

  let params = paramString.split(/[,](?=(?:[^)]*\([^(]*\))*[^()]*$)+/g)
  if (!params?.length) return value

  const themeKeys = FUNCTIONS[name].themeKeys
  if (themeKeys?.length) {
    params = params.map((param) => themeKeys.map((themeKey) => get(props.theme[themeKey], param)).find((value) => value !== undefined) || param)
  }

  return value.replace(/\{([^]*?)\}/, func(...params)) || value
}
