import { CssCompConstructor } from "."
import { TAGS } from "../constants"
import { create } from "./create"

type CssCompTags = {
  [key in typeof TAGS[number]]: CssCompConstructor
}

export const compTags = TAGS.reduce((acc, tag) => ({
  ...acc,
  [tag]: ((style) => {
    const styles = [style]
  
    return Object.assign(
      create(styles, tag),
      { styles, tag }
    )
  }) as CssCompConstructor
}), {} as CssCompTags)