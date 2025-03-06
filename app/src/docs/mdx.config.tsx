import { FC, PropsWithChildren } from 'react'
import { Code, Text } from '../components'
import { Title } from '../components/Title/Title'

const TitleWrapper = ({ children, tag }: PropsWithChildren & { tag: string }) => <Title css={{ mb: 8 }} as={tag}>{ children }</Title>

export const MdxComponents: { [key: string]: FC<PropsWithChildren> } = {
  p: ({ children }) => <Text css={{ mb: 8 }}>{ children }</Text>,
  h1: ({ children }) => <TitleWrapper tag='h1'>{ children }</TitleWrapper>,
  h2: ({ children }) => <TitleWrapper tag='h2'>{ children }</TitleWrapper>,
  h3: ({ children }) => <TitleWrapper tag='h3'>{ children }</TitleWrapper>,
  h4: ({ children }) => <TitleWrapper tag='h4'>{ children }</TitleWrapper>,
  h5: ({ children }) => <TitleWrapper tag='h5'>{ children }</TitleWrapper>,
  h6: ({ children }) => <TitleWrapper tag='h6'>{ children }</TitleWrapper>,
  pre: ({ children }) => <Code css={{ mb: 10 }}>{ children }</Code>,
  code: ({ children }) => <Code inline>{ children }</Code>,
}
