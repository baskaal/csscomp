import { comp } from "@/core"

export const Spacer = comp.div<{ size: string }>(({ size = 'm', css }) => ({
  d: 'flex',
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