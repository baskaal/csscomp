import { isArray, isObject, merge } from 'lodash'

import { CssKeyframes, CssStyleObject } from '../types'

export const flatten = (style: CssKeyframes | CssStyleObject, parentKey?: string): Record<string, Record<string, string>> => {
  return Object.entries(style).reduce((acc, [key, value]) => {
    if (isObject(value) && !isArray(value)) {
      const isMediaQuery = key.includes('@media')

      if (isMediaQuery) {
        return merge(acc, { [key]: flatten(value, parentKey) })
      }

      const path = parentKey ? `${parentKey} ${key}` : key
      return merge(acc, flatten(value, path))
    }

    return merge(acc, parentKey ? { [parentKey]: { [key]: value } } : { [key]: value })
  }, {})
}
