import { FC, PropsWithChildren, useState } from 'react'
import { Highlight } from 'prism-react-renderer'
import { sortBy } from 'lodash'
import { SHORTHANDS } from '@/core'
import { SCode, SCodeShortcutsCheckbox, SCodeShortcutsToggle } from './Code.styled'
import { CodeTheme } from './Code.theme'
import { Spacer } from '../Layout'

type CodeProps = PropsWithChildren & {
  lang?: string
  inline?: boolean
}

const replaceShorthands = (code: string) => {
  return sortBy(Object.entries(SHORTHANDS), ([key]) => key.length).reverse()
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
  const formattedCode = replaceShorthands(code)
  const containsShorthands = ['comp.', 'comp(', 'css(', 'css<', 'css={{'].some((val) => code.includes(val))
  const [showShorthands, setShowShorthands] = useState(true)

  return (
    <SCode {...props}>
      <Highlight language={language} code={props.inline ? code : showShorthands ? code : formattedCode} theme={CodeTheme}>
        {({ style, tokens, getLineProps, getTokenProps }) => (
          <pre style={style}>
            { tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                { line.map((token, key) => ((i < tokens.length - 1) || !token.empty) && <span key={key} {...getTokenProps({ token })} />) }
              </div>
            )) }
          </pre>
        )}
      </Highlight>
      { !props.inline && containsShorthands && (
        <SCodeShortcutsToggle as="label" onClick={() => setShowShorthands(!showShorthands)}>
          <Spacer direction='row' gutter={2}>
            <SCodeShortcutsCheckbox checked={showShorthands}  />
            <small>Shorthands</small>
          </Spacer>
        </SCodeShortcutsToggle>
      ) }
    </SCode>
  )
}
