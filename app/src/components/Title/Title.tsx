import { comp } from "@/core"

const TitleSizes = {
  h1: '1.75em',
  h2: '1.5em',
  h3: '1.25em',
  h4: '1em',
  h5: '1em',
  h6: '1em'
}

type TitleProps = {
  as: keyof typeof TitleSizes;
}

export const Title = comp.h1<TitleProps>(({ as = 'h1' }) => ({
  fs: TitleSizes[as],
  ff: 'title',
  fw: 'bold',
  lh: 1.6
}))