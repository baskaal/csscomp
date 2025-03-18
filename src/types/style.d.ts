import type * as CSS from 'csstype'

import { ABBREVIATIONS, TAGS } from '../constants'
import { CssKeyframes } from './keyframes'
import { CssInternalTheme } from './theme'

export type CssStyleDef<Props> = CssKeyframes | CssStyleFunction<Props> | CssStyleObject
export type CssStyleDefs = CssStyleDef[]
export type CssStyleFunction<Props> = (props: Props & { theme: CssInternalTheme }) => CssStyleObject

export type CssStyleObject = 
  | Partial<{ [K in keyof typeof ABBREVIATIONS]: CSS.Properties[typeof ABBREVIATIONS[K][0]] }>
  | Partial<{ [K in keyof CSS.PropertiesHyphen]: CSS.PropertiesHyphen[K] }>
  | Partial<{ [K in keyof CSS.Properties]: CSS.Properties[K] }>
  | Partial<{ [TK in typeof TAGS[number]]: CssStyleObject }>
  | { [key: string]: CssStyleObject }
