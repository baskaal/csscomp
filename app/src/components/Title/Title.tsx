import { comp } from "@/core"

const TitleSizes = {
  h1: '2.5em',
  h2: '2em',
  h3: '1.5em',
  h4: '1.25em',
  h5: '1.125em',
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