import type { FC, ForwardRefExoticComponent, PropsWithChildren, ReactElement, ReactNode, RefAttributes } from 'react'
import type { CssStyleDefs, SHORTHANDS, TAGS } from '@/core'
import type { colors } from '..'
import { CssInternalTheme } from './theme'
import { CssStyleDef } from './style'

// Props
export type PropsWithCSS = { css?: CssStyleDef }

// Css constructor
export type CssFunc = (style?: CssStyleDef) => (props: PropsWithCSS) => null

// Component constructor
export type CssComp = {
  (style?: CssStyleDef): (props: PropsWithChildren & PropsWithCSS) => ReactNode;
  styles: CssStyleDefs;
  tag: typeof TAGS[number];
}

// Component instance
export type CssCompsExtender = ((baseComp: any) => (style?: CssStyleDef) => (props: PropsWithChildren & PropsWithCSS) => ReactNode)
export type CssCompsTagConstructor = { [K in typeof TAGS[number]]: CssComp }
export type CssComps = CssCompsExtender & CssCompsTagConstructor