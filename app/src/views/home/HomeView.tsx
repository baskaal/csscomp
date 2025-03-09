import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import JsxParser from 'react-jsx-parser'
import { comp } from '@/core'
import { Logo, Container, Spacer, Code } from '../../components'

const TestComp = comp.button({})

const initialCode = `css={{
  bgc: 'grey.90',
  c: 'primary',
  p: 4,
  miw: '160px',
  bd: 'main',
  bdc: '[darken(primary,40)]',
  bdrs: 4,
  trs: 'all .4s ease',

  '&:hover': {
    bdc: '[darken(primary,20)]'
  }
}}`

export const HomeView = () => {
  const [code, setCode] = useState(initialCode)

  return (
    <Container css={{ ai: 'center', jc: 'center', maw: 'auto', px: 4 }}>
      <Spacer gutter={10} css={{ ai: 'center' }}>
        <Spacer gutter={5} css={{ ai: 'center' }}>
          <Logo />
          <p><strong>another CSS-in-JS framework</strong></p>
        </Spacer>
        <Code
          noAbbr={true}
          css={{ miw: '25rem', fs: '.75em' }}
          onChange={(code) => setCode(code)}
        >
          { initialCode }
        </Code>
        <NavLink to="/docs">
          <JsxParser
            bindings={{}}
            components={{ TestComp }}
            jsx={`<TestComp ${code}>Docs</TestComp>`}
          />
        </NavLink>
      </Spacer>
    </Container>
  )
}
