/* eslint-disable perfectionist/sort-intersection-types */
/* eslint-disable perfectionist/sort-union-types */

import type * as CSS from 'csstype'

import { ABBREVIATIONS, CssInternalTheme, CssKeyframes } from '@/core'

export type CssStyleDef<Props> = CssKeyframes | CssStyleFunction<Props> | CssStyleObject | TemplateStringsArray

export type CssStyleDefs = CssStyleDef[]

export type CssStyleFunction<Props> = (props: Props & { theme: CssInternalTheme }) => CssStyleObject

export type CssStyleObject =
  Partial<{ [K in keyof CSS.Properties]: CSS.Properties<CssValueFallbacks>[K] | CSS.Properties<CssValueFallbacks>[K][] }> |
  Partial<{ [K in keyof CSS.PropertiesHyphen]: CSS.PropertiesHyphen<CssValueFallbacks>[K] | CSS.PropertiesHyphen<CssValueFallbacks>[K][] }> |
  Partial<{ [K in keyof typeof ABBREVIATIONS]: CSS.Properties<CssValueFallbacks>[typeof ABBREVIATIONS[K][0]] | CSS.Properties<CssValueFallbacks>[typeof ABBREVIATIONS[K][0]][] }> |
  Partial<{ [K in PseudoKeys]: CssStyleObject }> |
  Partial<{ [key: string]: CssStyleObject }>

type CssValueFallbacks = null | number | string

type PseudoKeys = `&${CSS.Pseudos}` | CSS.Pseudos
