import type * as CSS from 'csstype'

import { ABBREVIATIONS, TAGS } from '../constants'
import { CssKeyframes } from './keyframes'
import { CssInternalTheme } from './theme'

// Style definition
export type CssStyleDef<Props> = CssKeyframes | CssStyleFunction<Props> | CssStyleObject
export type CssStyleDefs = CssStyleDef[]

// Style function
export type CssStyleFunction<Props> = (props: Props & { [key: string]: Record<string, number | string>; theme: CssInternalTheme, }) => CssStyleObject

// Style object
export type CssStyleObject = AbbreviationProp & RegHyphenProp & RegProp & TagProp

type AbbreviationProp = Partial<{ [K in keyof typeof ABBREVIATIONS]: Array<CSS.Properties<number | string>[typeof ABBREVIATIONS[K][0]]> | CSS.Properties<number | string>[typeof ABBREVIATIONS[K][0]] }>

type RegHyphenProp = Partial<{ [K in keyof CSS.PropertiesHyphen]: Array<CSS.PropertiesHyphen<number | string>[K]> | CSS.PropertiesHyphen<number | string>[K] }>

type RegProp = Partial<{ [K in keyof CSS.Properties]: Array<CSS.Properties<number | string>[K]> | CSS.Properties<number | string>[K] }>
type TagProp = Partial<{ [TK in typeof TAGS[number]]: CssStyleObject }>
