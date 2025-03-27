import { isArray, isObject } from 'lodash-es'

import { CssKeyframes, CssStyleObject } from '../types'

export const stringify = (style: CssKeyframes | CssStyleObject, depth = 0): string => {
  return Object.entries(style).reduce((acc, [key, value]) => {
    const indent = '  '.repeat(depth)

    if (isObject(value) && !isArray(value)) {
      const cssPath = key.replaceAll(/\s&+/ig, '')
      return acc + `${indent}${cssPath} {\n${stringify(value, depth + 1)}${indent}}\n`
    }

    const cssKey = key.replace(/([A-Z][a-z]+)/g, '-$1').toLowerCase()

    if (isArray(value)) {
      return acc + value.map((val) => `${indent}${cssKey}: ${String(val)};\n`).join('')
    }

    return acc + `${indent}${cssKey}: ${String(value)};\n`
  }, '')
}
