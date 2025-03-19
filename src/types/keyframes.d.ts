import { CssStyleObject } from '@/core'

export type CssKeyframes = Partial<Record<CssKeyframesKeys, CssStyleObject>>
export type CssKeyframesKeys = 
  | `${number}%` 
  | 'from' 
  | 'to'
