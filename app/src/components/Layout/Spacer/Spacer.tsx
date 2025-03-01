import { FC, PropsWithChildren } from "react"
import { PropsWithCSS, comp } from "@/core"

export const SSpacer = comp.div(({ size = 'm', s }) => ({
  d: 'flex',
  fxd: s?.flexDirection || 'column',
  w: '100%',

  '> * + *': {
    ...(s?.flexDirection === 'row' ? {
      ml: size
    }: {
      mt: size
    })
  }
}))

export const Spacer: FC<PropsWithChildren & PropsWithCSS> = (props) => {
  return <SSpacer {...props} />
}