import type * as CSS from 'csstype'
import { CssInternalTheme, CssTheme } from "./theme"
import { ABBREVIATIONS, TAGS } from "../constants"
import { CssKeyframes } from './keyframes'

type RegProp = Partial<{ [K in keyof CSS.Properties]: CSS.Properties<string | number>[K] | Array<CSS.Properties<string | number>[K]> }>
type RegHyphenProp = Partial<{ [K in keyof CSS.PropertiesHyphen]: CSS.PropertiesHyphen<string | number>[K] | Array<CSS.PropertiesHyphen<string | number>[K]> }>
type AbbreviationProp = Partial<{ [K in keyof typeof ABBREVIATIONS]: CSS.Properties<string | number>[typeof ABBREVIATIONS[K][0]] | Array<CSS.Properties<string | number>[typeof ABBREVIATIONS[K][0]]> }>
type TagProp = Partial<{ [TK in typeof TAGS[number]]: CssStyleObject }>

// Style object
export type CssStyleObject = RegProp & RegHyphenProp & AbbreviationProp & TagProp

// Style function
export type CssStyleFunction<Props> = (props: { theme: CssInternalTheme, [key: string]: any } & Props) => CssStyleObject

// Style definition
export type CssStyleDef<Props> = CssStyleFunction<Props> | CssStyleObject  | CssKeyframes
export type CssStyleDefs = CssStyleDef[]