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
  miw: 200,
  p: [2, 3, 4],
  fw: 500,
  ttf: 'uppercase',
  c: 'primary',
  bgc: '{rgba(primary, .1)}',
  bd: '1px solid primary',
  bdrs: 4,
  tsh: '0 0 5px {rgba(primary, .25)}',
  bsh: '0 0 10px {rgba(primary, .25)}',
  trns: 'all .4s ease',

  '&:hover': {
    bgc: '{rgba(primary, .2)}',
    bdrs: '50px'
  }
}}`

const Comp = comp.div({})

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
      <Spacer css={{ d: 'flex', ai: 'center', w: '100%', maw: '27rem', px: 5 }} gap={12}>
        <Spacer css={{ ai: 'center' }}>
          <Logo />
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
