import { comp } from '@/core'

import { Box } from '../../components'

const Test = comp.div`
  d: flex
  gap: 3
  bgc: gray
  bd: thick
  bdrs: 5
  borderColor: cyan
  p: 10px 20px

  span {
    color: red

    + span {
      color: lightgreen

      &:hover {
        color: yellow

        &:after {
          content: ' but actually yellow'
        }
      }
    }
  }
`

export const PlaygroundView = () => {
  return (
    <Box css={{ d: 'flex', ai: 'center', jc: 'center', w: '100%', mih: '100%', py: 10 }}>
      <Test>
        <span>red</span>
        <span>green</span>
      </Test>
    </Box>
  )
}
