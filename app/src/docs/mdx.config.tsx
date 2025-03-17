import { FC, PropsWithChildren } from 'react'

import { Box, Code, Text } from '../components'
import { Title } from '../components/Title/Title'

export const MdxComponents: { [key: string]: FC<PropsWithChildren> } = {
  p: ({ children }) => <Text css={{ mb: 8 }}>{children}</Text>,
  h1: ({ children }) => <Title as='h1' css={{ mb: 8 }}>{children}</Title>,
  h2: ({ children }) => <Title as='h2' css={{ mb: 8 }}>{children}</Title>,
  h3: ({ children }) => <Title as='h3' css={{ mb: 8 }}>{children}</Title>,
  h4: ({ children }) => <Title as='h4' css={{ mb: 8 }}>{children}</Title>,
  h5: ({ children }) => <Title as='h5' css={{ mb: 8 }}>{children}</Title>,
  h6: ({ children }) => <Title as='h6' css={{ mb: 8 }}>{children}</Title>,
  pre: ({ children }) => <Code css={{ mb: 10 }}>{children}</Code>,
  code: ({ children }) => <Code inline>{children}</Code>,
  ul: ({ children }) => <Box as='ul' css={{ mb: 14, lh: 1.75 }}>{children}</Box>,
}
