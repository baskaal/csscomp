import { CssStyleDef } from ".."
import { CssComp } from "./"
import { create } from "./create"

export type CssCompExtender = <Props>(baseComp: CssComp) => (style: CssStyleDef<Props>) => CssComp

export const compExtend: CssCompExtender = ({ styles, tag }) => (style) => {
  styles.push(style)

  return Object.assign(
    create(styles, tag),
    { styles, tag }
  )
}