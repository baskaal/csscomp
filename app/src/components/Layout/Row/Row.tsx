import { FC, PropsWithChildren } from "react"
import { PropsWithCSS, comp } from "@/core"

type RowProps = {
  gutter: string;
}

export const SRow = comp.div(({ theme, css, gutter = 'm' }) => ({
  d: 'flex',
  fxd: 'row',
  fxw: css.flexWrap || 'wrap',
  jc: 'center',
  w: gutter && `calc(100% + ${theme.space[gutter]})`,
  mx: gutter && `calc(-${theme.space[gutter]} / 2)`,

  '> *': {
    mb: css.flexWrap === 'wrap' && gutter && `calc(${theme.space[gutter]})`,
    px: gutter && `calc(${theme.space[gutter]} / 2)`
  }
}))

export const Row: FC<PropsWithChildren & PropsWithCSS & RowProps> = (props) => {
  return <SRow {...props} />
}