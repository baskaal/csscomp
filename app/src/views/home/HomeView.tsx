import { useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { BookOpen } from 'react-feather'
import JsxParser from 'react-jsx-parser'
import { comp } from '@/core'
import { Logo, Container, Spacer, Code } from '../../components'

const initialCode = `css={{
  d: 'flex',
  ai: 'center',
  jc: 'center',
  miw: '180px',
  p: 4,
  fw: 500,
  ttf: 'uppercase',
  c: 'primary',
  bgc: '{darken(primary,40)}',
  bd: 'main',
  bdc: 'primary',
  bdrs: 4,
  cur: 'pointer',
  trns: 'all .4s ease',

  ':not(:last-child)': {
    mr: '{space(2.5)}'
  },

  '&:hover': {
    c: '{darken(primary,40)}',
    bgc: 'primary',
    bdrs: '50px'
  }
}}`

const Comp = comp.button({})

export const HomeView = () => {
  const [code, setCode] = useState(initialCode)
  const [err, setErr] = useState('')
  const focusRef = useRef<HTMLElement>()
  
  const onChange = (value: string) => {
    if (typeof value !== 'string') return
    setCode(value)
    setErr('')
  }

  const onFocus = () => {
    focusRef.current?.scrollIntoView()
  }

  const onErr = (error: Error) => {
    setErr(error.message.split('(')[0])
  }

  return (
    <Container css={{ ai: 'center', jc: 'center', maw: 'auto', py: 20, svg: { display: 'inline-block' } }}>
      <Spacer gutter={8} css={{ ai: 'center' }}>
        <Spacer gutter={4} css={{ ai: 'center' }}>
          <Logo />
          <p><strong>another CSS-in-JS framework</strong></p>
        </Spacer>
        <Code
          css={{ w: '25rem', fs: '.75em' }}
          err={err}
          onChange={onChange}
          onFocus={onFocus}
          value={code}
        >
        </Code>
        <NavLink to="/docs" ref={focusRef}>
          <JsxParser
            onError={onErr}
            components={{ Comp, BookOpen }}
            jsx={`
              <Comp ${!err ? code : initialCode}>
                <BookOpen size="1em" />
                <span>Docs</span>
              </Comp>
            `}
          />
        </NavLink>
      </Spacer>
    </Container>
  )
}
