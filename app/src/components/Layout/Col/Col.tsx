import { FC, PropsWithChildren } from "react"
import { isArray } from 'lodash'
import { PropsWithCSS, comp } from '@/core'

export const SCol = comp.div(({ width }) => ({
  pos: 'relative',
  fxd: 'column',
  fxg: 1,

  ...(width !== undefined && {
    fxb: isArray(width) ? width.map((w) => `${w}%`) : `${width}%`,
    fxg: 0,
    fxs: 0,
    miw: isArray(width) ? width.map((w) => `${w}%`) : `${width}%`
  })
}))

export const Col: FC<PropsWithChildren & PropsWithCSS> = (props) => {
  return <SCol {...props} />
}