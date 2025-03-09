import { FC, PropsWithChildren } from 'react'
import { Box, Code, Text } from '../components'
import { Title } from '../components/Title/Title'

export const MdxComponents: { [key: string]: FC<PropsWithChildren> } = {
  h1: ({ children }) => <Title css={{ mb: 8 }} as='h1'>{ children }</Title>,
  h2: ({ children }) => <Title css={{ mb: 8 }} as='h2'>{ children }</Title>,
  h3: ({ children }) => <Title css={{ mb: 8 }} as='h3'>{ children }</Title>,
  h4: ({ children }) => <Title css={{ mb: 8 }} as='h4'>{ children }</Title>,
  h5: ({ children }) => <Title css={{ mb: 8 }} as='h5'>{ children }</Title>,
  h6: ({ children }) => <Title css={{ mb: 8 }} as='h6'>{ children }</Title>,
  p: ({ children }) => <Text css={{ mb: 8 }}>{ children }</Text>,
  pre: ({ children }) => <Code css={{ mb: 10 }}>{ children }</Code>,
  code: ({ children }) => <Code inline>{ children }</Code>,
  ul: ({ children }) => <Box as="ul" css={{ lh: 1.75, mb: 14 }}>{ children }</Box>,
}
