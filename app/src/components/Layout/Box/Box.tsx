import { FC, PropsWithChildren } from "react"
import { PropsWithCSS, comp } from "@/core"

export const SBox = comp.div({})

export const Box: FC<PropsWithChildren & PropsWithCSS & Record<string, any>> = (props) => {
  return <SBox {...props} />
}