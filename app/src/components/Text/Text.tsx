import { comp } from "@/core"

const SText = comp.p(({ as }) => ({
  lh: 1.5,

  ...(as === 'small' && {
    fs: '.8em'
  })
}))

export const Text = ({ ...props }) => {
  return <SText {...props} />
}