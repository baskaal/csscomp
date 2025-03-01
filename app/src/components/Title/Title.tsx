import { FC, PropsWithChildren } from "react"
import { PropsWithCSS, comp } from "@/core"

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
  [key: string]: any;
}

const STitle = comp.h1(({ as, theme }: PropsWithCSS & TitleProps) => ({
  fs: TitleSizes[as],
  ff: theme.fonts.title || 'inherit',
  fw: 'bold',
  lh: 1.6,
  trs: 'all .3s ease'
}))

export const Title: FC<PropsWithChildren & PropsWithCSS & TitleProps> = ({ as = 'h1', ...props }) => {
  return <STitle {...props} as={as} {...props} />
}