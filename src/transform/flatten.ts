import { isArray, isObject, merge } from 'lodash-es'

import { CssKeyframes, CssStyleObject } from '@/core'

export const flatten = (style: CssKeyframes | CssStyleObject, parentKey?: string): Record<string, Record<string, string>> => {
  return Object.entries(style).reduce((acc, [key, value]) => {
    if (isObject(value) && !isArray(value)) {
      if (key.includes('@media')) {
        return merge(acc, { [key]: flatten(value, parentKey) })
      }

      const path = parentKey ? `${parentKey} ${key}` : key
      return merge(acc, flatten(value, path))
    }

    return merge(acc, parentKey ? { [parentKey]: { [key]: value } } : { [key]: value })
  }, {})
}
