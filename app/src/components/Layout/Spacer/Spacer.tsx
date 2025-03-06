import { comp } from "@/core"

export const Spacer = comp.div<{ size: number }>(({ size = 4, css }) => ({
  d: 'inline-flex',
  fxd: 'column',
  w: '100%',

  '> * + *': {
    ...(css?.flexDirection === 'row' ? {
      ml: size
    }: {
      mt: size
    })
  }
}))