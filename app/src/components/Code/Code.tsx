import { Highlight } from 'prism-react-renderer'
import { ChangeEvent, FC, FocusEventHandler, KeyboardEvent, MutableRefObject, PropsWithChildren, useEffect, useState } from 'react'
import { AlertCircle } from 'react-feather'

import { SCode, SCodeEditor, SCodeErr } from './Code.styled'
import { controls } from './controls'
import { CodeTheme } from './theme'

type CodeProps = PropsWithChildren & {
  err?: string
  focusRef?: MutableRefObject<HTMLElement>
  inline?: boolean
  lang?: string
  onChange?: (value: string) => void
  onFocus?: FocusEventHandler<HTMLTextAreaElement>
  value?: string
}

export const Code: FC<CodeProps> = ({ children, lang = 'tsx', err, onFocus, onChange, ...props }) => {
  const language = children?.props?.className.split('-')[1] || lang
  const code = props.value || children?.props?.children || children || ''
  const [currentCode, setCurrentCode] = useState('')

  useEffect(() => {
    setCurrentCode(code)
  }, [])

  const handleOnChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    if (!onChange) return

    setCurrentCode(event.target.value)
    onChange(event.target.value)
  }

  const handleOnKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (!onChange) return

    controls(event.currentTarget, event)
    setCurrentCode(event.currentTarget.value)
    onChange(event.currentTarget.value)
  }

  return (
    <SCode {...props}>
      {currentCode && (
        <Highlight code={currentCode} language={language} theme={CodeTheme}>
          {({ style, tokens, getLineProps, getTokenProps }) => (
            <pre style={style}>
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })}>
                  {line.map((token, key) => ((i < tokens.length - 1) || !token.empty) && <span key={key} {...getTokenProps({ token })} />)}
                </div>
              ))}
            </pre>
          )}
        </Highlight>
      )}
      {onChange && (
        <SCodeEditor
          onChange={handleOnChange}
          onFocus={onFocus}
          onKeyDown={handleOnKeyDown}
          value={currentCode}
        />
      )}
      {!!err && (
        <SCodeErr>
          <AlertCircle size='1em' />
          <span>{err}</span>
        </SCodeErr>
      )}
    </SCode>
  )
}
