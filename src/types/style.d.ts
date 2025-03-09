import type * as CSS from 'csstype'
import { CssInternalTheme, CssTheme } from "./theme"
import { ABBREVIATIONS, TAGS } from "../constants"
import { CssKeyframes } from './keyframes'

// Style object
export type CssStyleObjectAbbreviationKeys = keyof typeof ABBREVIATIONS
// export type CssStyleObjectAbbreviationValue<K> = CSS.Properties<typeof ABBREVIATIONS[K]>

export type CssStyleObjectKeys = keyof CSS.Properties | CSS.Pseudos | CssStyleObjectAbbreviationKeys | keyof TAGS
export type CssStyleObjectValues<K> = CSS.Properties[K] | CSS.Properties[K][]
export type CssStyleObject = Partial<{ [K in CssStyleObjectKeys]: CssStyleObjectValues<K> | CssStyleObjectValues<K>[] }>

// Style function
export type CssStyleFunction<Props> = (props: { theme: CssInternalTheme, [key: string]: any } & Props) => CssStyleObject

// Style definition
export type CssStyleDef<Props> = CssStyleFunction<Props> | CssStyleObject  | CssKeyframes
export type CssStyleDefs = CssStyleDef[]