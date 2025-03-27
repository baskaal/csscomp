import { isArray, isObject } from 'lodash-es'
import { Highlight } from 'prism-react-renderer'
import { ChangeEventHandler, FC, FocusEventHandler, MutableRefObject, PropsWithChildren, useEffect, useState } from 'react'
import { AlertCircle } from 'react-feather'

import { ABBREVIATIONS } from '@/core'

import { Spacer } from '../Layout'
import { SCode, SCodeEditor, SCodeErr, SCodeShortcutsCheckbox, SCodeShortcutsToggle } from './Code.styled'
import { CodeTheme } from './Code.theme'

type CodeProps = PropsWithChildren & {
  err?: string
  focusRef?: MutableRefObject<HTMLElement>
  inline?: boolean
  lang?: string
  noAbbr?: boolean
  onChange?: ChangeEventHandler<HTMLInputElement>
  onFocus?: FocusEventHandler<HTMLInputElement>
}

const transform = (obj: any, abbr?: boolean, parentKey?: string) => {
  return Object.entries(obj).reduce((acc1, [key1, value1]) => {
    if (isObject(value1) && !isArray(value1)) {
      return { ...acc1, ...transform(value1, abbr, key1) }
    }

    const props: string[] = !abbr
      ? [Object.entries(ABBREVIATIONS)
          .find(([key, value]) => value.includes(key1))]
          .map(([key]) => key)
      : ABBREVIATIONS[key1]

    return props?.reduce((acc2, newProp) => ({
      ...acc2,
      ...(parentKey
        ? {
            [parentKey]: { ...acc2[parentKey], [newProp]: value1 }
          }
        : {
            [newProp]: value1,
          })
    }), acc1)
  }, {})
}

// TODO: Figure out how to split objects from function components with conditions
const transformCode = (code: string, abbr: boolean) => {
  const attrMatch = code.matchAll(/(?<=\{)\{(.|\n)*?\}(?=\})/g)
  const funcMatch = code.matchAll(/(?<=\()\{[^\}][^\)]*/g)
  const object = JSON.parse(match?.[0].replaceAll(/(\w+):/g, '"$1":').replaceAll("'", '"'))
  const transformed = transform(object, abbr)
  const stringified = JSON.stringify(transformed, null, 2)
    .replaceAll(/"(\w+)":/g, '$1:')
    .replaceAll(/(\n\s+?")/g, '\n$1')

  return `css={${stringified}}`
}

export const Code: FC<CodeProps> = ({ children, lang = 'tsx', err, onFocus, ...props }) => {
  const language = children?.props?.className.split('-')[1] || lang
  const code = props.value || children?.props?.children || children || ''
  const containsAbbreviations = ['comp.', 'comp(', 'css(', 'css<', 'css={{'].some((val) => code?.includes(val))
  const [showAbbreviations, setShowAbbreviations] = useState(true)
  const [currentCode, setCurrentCode] = useState('')

  useEffect(() => {
    setCurrentCode(code)
  }, [])

  const toggleAbbreviations = () => {
    setShowAbbreviations(!showAbbreviations)
    setCurrentCode(transformCode(currentCode, showAbbreviations))
  }

  const handleOnChange = (event) => {
    const value = event.target.value
    setCurrentCode(value)
    props.onChange(event.target.value)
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
      {props.onChange && (
        <SCodeEditor
          onChange={handleOnChange}
          onFocus={onFocus}
          onKeyDown={(event) => {
            const textArea = event.currentTarget

            if (event.key === 'Tab') {
              event.preventDefault()
              textArea.setRangeText(' '.repeat(2), textArea.selectionStart, textArea.selectionEnd, 'end')
            }
          }}
          value={currentCode}
        />
      )}
      {!!err && (
        <SCodeErr>
          <AlertCircle size='1em' />
          <span>{err}</span>
        </SCodeErr>
      )}
      {false && !props.inline && !props.noAbbr && containsAbbreviations && !err && (
        <SCodeShortcutsToggle as='label' onClick={toggleAbbreviations}>
          <Spacer direction='row' gap={2}>
            <SCodeShortcutsCheckbox checked={showAbbreviations} />
            <small>Abbreviations</small>
          </Spacer>
        </SCodeShortcutsToggle>
      )}
    </SCode>
  )
}
