import { TAGS } from "../constants";
import { CssStyleDef, CssStyleDefs } from "../types";
import { CssCompCreate } from "./create";
import { compExtend } from "./extend";
import { compTags } from "./tags";

export type CssCompElementProps<Props> = {
  css?: CssStyleDef<Props>;
  as?: typeof TAGS[number];
}

export type CssComp = ReturnType<CssCompCreate> & {
  styles: CssStyleDefs;
  tag: typeof TAGS[number];
}

export type CssCompConstructor = <Props>(style: CssStyleDef<Props>) => CssComp

export const comp = Object.assign(
  compExtend,
  compTags
)