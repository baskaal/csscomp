import { PropsWithChildren, PropsWithoutRef, ReactElement } from 'react'

import { CssInternalTheme, CssStyleDef, CssStyleDefs } from '@/core'

export type CssComp<P, T extends keyof JSX.IntrinsicElements> = {
  (props: CssCompProps<P, T>): ReactElement
  styles: CssStyleDefs;
  tag: JSX.IntrinsicElements[T];
}

export type CssCompProps<P, T extends keyof JSX.IntrinsicElements> =
  & JSX.IntrinsicElements[T]
  & P
  & PropsWithChildren
  & PropsWithoutRef
  & {
    as?: keyof JSX.IntrinsicElements;
    css?: CssStyleDef<P>;
    theme?: CssInternalTheme;
  }

export type CssTags = {
  [T in keyof JSX.IntrinsicElements]: <P>(style: CssStyleDef<P>) => CssComp<P, T>
}
