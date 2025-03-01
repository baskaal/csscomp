import type { PropsWithChildren } from 'react'
import type { SHORTHANDS, TAGS } from '@/core'
import type { colors } from '..'
import type * as CSS from 'csstype'

// Theme
export interface InternalTheme {
  fonts: Record<string, string>
  fontSizes: Record<string, string | number>
  colors: Partial<typeof colors>
  space: Record<string, string | number>
  sizes: Record<string, number>
  borders: Record<string, string>
  radii: Record<string, string | number>
  durations: Record<string, string | number>
  breakpoints: Array<string | number>
  rootFontSizes: Array<string | number>
}

export type CssTheme = Partial<InternalTheme>

export type Comps = Record<string, { defaults?: Style }>

// Style object
export type StyleObjectKeys = keyof CSS.Properties | CSS.Pseudos | typeof SHORTHANDS
export type StyleObjectValues<K> = CSS.Properties[K] | [CSS.Properties[K], ...Array<CSS.Properties[K]>]
export type StyleObject = Partial<{ [K in StyleObjectKeys]: StyleObjectValues<K> | StyleObjectValues<K>[] }> & { [key: string]: any }

// Style function
export type StyleFunction = (props: StyleProps) => StyleObject

// Style function props
export type StyleProps = { css?: StyleObject, theme: InternalTheme, comps?: Comps, sref?: string, [key: string]: any }

// Style definition
export type Style = StyleObject | StyleFunction

// Style variant definition
export type StyleVariants = { [variantKey: string]: Style } | ((props: StyleProps) => Record<string, Style>)

// Wrapper components
export type PropsWithCSS = { css?: StyleObject, theme?: InternalTheme }

// Keyframes
export type KeyframesKeys = 'from' | 'to' | '1%' | '2%' | '3%' | '4%' | '5%' | '6%' | '7%' | '8%' | '9%' | '10%' | '11%' | '12%' | '13%' | '14%' | '15%' | '16%' | '17%' | '18%' | '19%' | '20%' | '21%' | '22%' | '23%' | '24%' | '25%' | '26%' | '27%' | '28%' | '29%' | '30%' | '31%' | '32%' | '33%' | '34%' | '35%' | '36%' | '37%' | '38%' | '39%' | '40%' | '41%' | '42%' | '43%' | '44%' | '45%' | '46%' | '47%' | '48%' | '49%' | '50%' | '51%' | '52%' | '53%' | '54%' | '55%' | '56%' | '57%' | '58%' | '59%' | '60%' | '61%' | '62%' | '63%' | '64%' | '65%' | '66%' | '67%' | '68%' | '69%' | '70%' | '71%' | '72%' | '73%' | '74%' | '75%' | '76%' | '77%' | '78%' | '79%' | '80%' | '81%' | '82%' | '83%' | '84%' | '85%' | '86%' | '87%' | '88%' | '89%' | '90%' | '91%' | '92%' | '93%' | '94%' | '95%' | '96%' | '97%' | '98%' | '99%' | '100%'
export type KeyframesObject = Partial<Record<KeyframesKeys, StyleObject>>

// S instance
export type CssFunc = ((style: Style) => (props: Record<string, boolean>) => null)

export interface CssComp {
  (defaults: Style): FC<PropsWithChildren & PropsWithCSS>,
  defaults: StyleObject,
  key: typeof TAGS[number],
}

export type CssComps = Record<typeof TAGS[number], CssComp>;