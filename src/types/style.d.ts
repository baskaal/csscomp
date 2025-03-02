import type * as CSS from 'csstype'
import { CssInternalTheme, CssTheme } from "./theme"
import { SHORTHANDS, TAGS } from "../constants"

// Style object
export type CssStyleObjectKeys = keyof CSS.Properties | keyof CSS.Pseudos | typeof SHORTHANDS
export type CssStyleObjectValues<K> = CSS.Properties[K] | [CSS.Properties[K], ...Array<CSS.Properties[K]>]
export type CssStyleObject = Partial<{ [K in CssStyleObjectKeys]: CssStyleObjectValues<K> | CssStyleObjectValues<K>[] }> & { [key: string]: any }

// Style function
export type CssStyleFunction = (props: CssCompProps) => CssStyleObject

// Style function props
export type CssCompProps = { css?: CssStyleDef, theme: CssInternalTheme, as?: typeof TAGS[number], [key: string]: any }

// Style definition
export type CssStyleDef = CssStyleObject | CssStyleFunction
export type CssStyleDefs = (CssStyleDef | undefined)[]