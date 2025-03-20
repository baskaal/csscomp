import type * as CSS from 'csstype'

import { ABBREVIATIONS, CssInternalTheme, CssKeyframes, TAGS } from '@/core'

export type CssStyleDef<Props> = CssKeyframes | CssStyleFunction<Props> | CssStyleObject
export type CssStyleDefs = CssStyleDef[]
export type CssStyleFunction<Props> = (props: Props & { theme: CssInternalTheme }) => CssStyleObject

export type CssStyleObject =
  & Partial<{ [K in keyof CSS.Properties]: CSS.Properties[K] }>
  & Partial<{ [K in keyof CSS.PropertiesHyphen]: CSS.PropertiesHyphen[K] }>
  & Partial<{ [K in keyof typeof ABBREVIATIONS]: CSS.Properties[typeof ABBREVIATIONS[K][0]] }>
  | { [K in keyof JSX.IntrinsicElements]: CssStyleObject }
  | { [K in PseudoKeys]: CssStyleObject }

type PseudoKeys = `&${CSS.Pseudos}` | CSS.Pseudos
