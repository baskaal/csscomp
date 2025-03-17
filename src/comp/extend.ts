import { CssStyleDef } from '..'
import { CssComp } from './'
import { create } from './create'

export const compExtend = <Props>({ styles, tag }: CssComp<unknown>) => (style: CssStyleDef<Props>) => {
  styles.push(style)

  return Object.assign(create([...styles], tag), { styles, tag }) as CssComp<Props>
}
