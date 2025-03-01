import { FC, PropsWithChildren } from "react"
import { comp } from "@/core"

export const SContainer = comp.div({
  pos: 'relative',
  d: 'flex',
  fxd: 'column',
  w: '100%',
  maw: '1200px'
})

export const Container: FC<PropsWithChildren> = (props) => {
  return <SContainer {...props} />
}