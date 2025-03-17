import { TAGS } from '../constants'
import { CssStyleDef, CssStyleDefs } from '../types'
import { CssCompCreate } from './create'
import { compExtend } from './extend'
import { compTags } from './tags'

export type CssComp<Props> = ReturnType<CssCompCreate<Props>> & {
  styles: CssStyleDefs;
  tag: typeof TAGS[number];
}

export type CssCompConstructor = <Props>(style: CssStyleDef<Props>) => CssComp<Props>

export type CssCompElementProps<Props> = {
  as?: typeof TAGS[number];
  css?: CssStyleDef<Props>;
}

export const comp = Object.assign(
  compExtend,
  compTags
)
