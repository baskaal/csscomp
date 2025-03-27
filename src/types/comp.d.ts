/* eslint-disable perfectionist/sort-intersection-types */
/* eslint-disable perfectionist/sort-union-types */

import { ForwardRefExoticComponent, ReactNode, RefAttributes } from 'react'

import { CssInternalTheme, CssStyleDef, CssStyleDefs } from '@/core'

export type CssComp<P = Record<string, unknown>, T extends keyof JSX.IntrinsicElements = 'div'> =
  CssCompFunction<P, T> &
  {
    styles: CssStyleDefs;
    tag: T;
  }

export type CssCompFunction<P = Record<string, unknown>, T extends keyof JSX.IntrinsicElements = 'div'> = ForwardRefExoticComponent<CssCompProps<P, T> & RefAttributes<unknown>>

export type CssCompProps<P = Record<string, unknown>, T extends keyof JSX.IntrinsicElements = 'div'> =
  JSX.IntrinsicElements[T] &
  P &
  {
    as?: keyof JSX.IntrinsicElements;
    children?: ReactNode;
    css?: CssStyleDef<P>;
    theme?: CssInternalTheme;
  }

export type CssExtend = <P = Record<string, unknown>>(baseComp: CssComp<any, any>) => (style: CssStyleDef<P>) => CssComp<P>

export type CssTags = {
  [T in keyof JSX.IntrinsicElements]: <P>(style: CssStyleDef<P>) => CssComp<P, T>
}
