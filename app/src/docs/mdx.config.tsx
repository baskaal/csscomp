import { FC, PropsWithChildren } from 'react'
import { kebabCase } from 'lodash'
import { Box, Code } from '../components'
import { Title } from '../components/Title/Title'

export const MdxComponents: { [key: string]: FC<PropsWithChildren> } = {
  h1: ({ children }) => (
    <Title as="h1" id={kebabCase(JSON.stringify(children))}>
      <Box css={{ display: 'inline-flex', mr: 's', color: 'greenDark' }}>#</Box>
      { children }
    </Title>
  ),
  h2: ({ children }) => (
    <Title as="h2" id={kebabCase(JSON.stringify(children))}>
      <Box css={{ display: 'inline-flex', mr: 's', color: 'greenDark' }}>#</Box>
      { children }
    </Title>
  ),
  h3: ({ children }) => (
    <Title as="h3" id={kebabCase(JSON.stringify(children))}>
      <Box css={{ display: 'inline-flex', mr: 's', color: 'greenDark' }}>#</Box>
      { children }
    </Title>
  ),
  h4: ({ children }) => (
    <Title as="h4" id={kebabCase(JSON.stringify(children))}>
      <Box css={{ display: 'inline-flex', mr: 's', color: 'greenDark' }}>#</Box>
      { children }
    </Title>
  ),
  h5: ({ children }) => (
    <Title as="h5" id={kebabCase(JSON.stringify(children))}>
      <Box css={{ display: 'inline-flex', mr: 's', color: 'greenDark' }}>#</Box>
      { children }
    </Title>
  ),
  h6: ({ children }) => (
    <Title as="h6" id={kebabCase(JSON.stringify(children))}>
      <Box css={{ display: 'inline-flex', mr: 's', color: 'greenDark' }}>#</Box>
      { children }
    </Title>
  ),
  pre: ({ children }) => <Code>{ children }</Code>,
  code: ({ children }) => <Code inline>{ children }</Code>
}
