import { useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { BookOpen } from 'react-feather'
import JsxParser from 'react-jsx-parser'
import { comp } from '@/core'
import { Logo, Spacer, Code, Box } from '../../components'

const initialCode = `css={{
  d: 'flex',
  ai: 'center',
  jc: 'center',
  gap: '{space(2.5)}',
  w: ['100%', 'auto'],
  p: '4 16',
  fw: 500,
  ttf: 'uppercase',
  c: 'primary',
  bgc: '{darken(primary,40)}',
  bd: '1px solid primary',
  bdrs: 4,
  tsh: '0 0 5px {rgba(primary, .25)}',
  bsh: '0 0 10px {rgba(primary, .25)}',
  cur: 'pointer',
  trns: 'all .4s ease',

  '&:hover': {
    c: '{darken(primary,40)}',
    tsh: '0 0 5px {rgba(black, .25)}',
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
    <Box css={{ d: 'flex', ai: 'center', jc: 'center', py: 10, w: '100%', mih: '100%' }}>
      <Spacer gutter={8} css={{ w: '100%', maw: '27rem', px: 5, ai: 'center', d: 'flex' }}>
        <Spacer gutter={4} css={{ ai: 'center' }}>
          <Logo />
          <p><strong>another CSS-in-JS framework</strong></p>
        </Spacer>
        <Code
          css={{ w: '100%', fs: '.75em' }}
          err={err}
          onChange={onChange}
          onFocus={onFocus}
          value={code}
        >
        </Code>
        <NavLink
          to="/docs"
          ref={focusRef}
          style={{ width: '100%' }}
        >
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
    </Box>
  )
}
