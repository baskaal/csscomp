import { useRef, useState } from 'react'
import { BookOpen } from 'react-feather'
import JsxParser from 'react-jsx-parser'
import { NavLink } from 'react-router-dom'

import { comp } from '@/core'

import { Box, Code, Logo, Spacer } from '../../components'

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
    <Box css={{ d: 'flex', ai: 'center', jc: 'center', w: '100%', mih: '100%', py: 10 }}>
      <Spacer css={{ d: 'flex', ai: 'center', w: '100%', maw: '27rem', px: 5 }} gutter={8}>
        <Spacer css={{ ai: 'center' }} gutter={4}>
          <Logo />
          <p><strong>another CSS-in-JS framework</strong></p>
        </Spacer>
        <Code
          css={{ w: '100%', fs: '.75em' }}
          err={err}
          onChange={onChange}
          onFocus={onFocus}
          value={code}
        />
        <NavLink
          ref={focusRef}
          style={{ width: '100%' }}
          to='/docs'
        >
          <JsxParser
            components={{ Comp, BookOpen }}
            jsx={`
              <Comp ${!err ? code : initialCode}>
                <BookOpen size="1em" />
                <span>Docs</span>
              </Comp>
            `}
            onError={onErr}
          />
        </NavLink>
      </Spacer>
    </Box>
  )
}
