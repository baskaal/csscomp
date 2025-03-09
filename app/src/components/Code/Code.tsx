import { FC, PropsWithChildren, useRef, useState } from 'react'
import { Highlight } from 'prism-react-renderer'
import { sortBy } from 'lodash'
import { ABBREVIATIONS } from '@/core'
import { SCode, SCodeShortcutsCheckbox, SCodeShortcutsToggle } from './Code.styled'
import { CodeTheme } from './Code.theme'
import { Box, Spacer } from '../Layout'

type CodeProps = PropsWithChildren & {
  lang?: string
  inline?: boolean
}

const replaceAbbreviations = (code: string) => {
  return sortBy(Object.entries(ABBREVIATIONS), ([key]) => key.length).reverse()
    .reduce((acc, [shortProp, regProps]) => {
      if (regProps.length === 1) return acc.replaceAll(` ${shortProp}:`, ` ${regProps[0]};:`)

      const lineSplitRegex = new RegExp(String.raw`(.+${shortProp}:.+)`, "g");
      const strings: string[] = acc?.split(lineSplitRegex)

      if (strings.length === 1) return acc.replaceAll(` ${shortProp}:`, ` ${regProps[0]};:`)

      return strings.map((string) => {
        if (!string.includes(`${shortProp}:`)) { return string }

        return regProps.map((regProp) => string.replace(`${shortProp}:`, `${regProp};:`)).join('\n')
      }).join('')
    }, String(code))
    .replaceAll(';:', ':')
}

export const Code: FC<CodeProps> = ({ children, lang = 'tsx', ...props }) => {
  const language = children?.props?.className.split('-')[1] || lang
  const code = children?.props?.children || children || ''
  const formattedCode = replaceAbbreviations(code)
  const containsAbbreviations = ['comp.', 'comp(', 'css(', 'css<', 'css={{'].some((val) => code.includes(val))
  const [showAbbreviations, setShowAbbreviations] = useState(true)
  const codeRef = useRef()

  return (
    <SCode {...props}>
      <Highlight language={language} code={props.inline ? code : showAbbreviations ? code : formattedCode} theme={CodeTheme}>
        {({ style, tokens, getLineProps, getTokenProps }) => (
          <Box
            as='pre'
            css={{ outline: 0, }}
            style={style}
            ref={codeRef}
            contentEditable={!!props.onChange}
            onInput={() => props.onChange(codeRef.current.innerText)}
            onFocus={() => codeRef.current?.scrollIntoView()}
          >
            { tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                { line.map((token, key) => ((i < tokens.length - 1) || !token.empty) && <span key={key} {...getTokenProps({ token })} />) }
              </div>
            )) }
          </Box>
        )}
      </Highlight>
      { !props.inline && !props.noAbbr && containsAbbreviations && (
        <SCodeShortcutsToggle as="label" onClick={() => setShowAbbreviations(!showAbbreviations)}>
          <Spacer direction='row' gutter={2}>
            <SCodeShortcutsCheckbox checked={showAbbreviations}  />
            <small>Abbreviations</small>
          </Spacer>
        </SCodeShortcutsToggle>
      ) }
    </SCode>
  )
}
