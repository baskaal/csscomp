import type * as CSS from 'csstype'
import { CssInternalTheme, CssTheme } from "./theme"
import { SHORTHANDS, TAGS } from "../constants"
import { CssKeyframes } from './keyframes'

// Style object
export type CssStyleObjectKeys = keyof CSS.Properties | keyof CSS.Pseudos | typeof SHORTHANDS
export type CssStyleObjectValues<K> = CSS.Properties[K] | [CSS.Properties[K], ...Array<CSS.Properties[K]>]
export type CssStyleObject = Partial<{ [K in CssStyleObjectKeys]: CssStyleObjectValues<K> | CssStyleObjectValues<K>[] }> & { [key: string]: any }

// Style function
export type CssStyleFunction<Props> = (props: { theme: CssInternalTheme, [key: string]: any } & Props) => CssStyleObject

// Style definition
export type CssStyleDef<Props> = CssStyleFunction<Props> | CssStyleObject  | CssKeyframes
export type CssStyleDefs = CssStyleDef[]