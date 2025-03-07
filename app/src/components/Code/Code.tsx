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

export const Code: FC<CodeProps> = ({ children, lang = 'tsx', ...props }) => {
  const language = children?.props?.className.split('-')[1] || lang
  const code = children?.props?.children || children || ''
  // TODO: fix case where shorthand targets multiple properties
  const formattedCode = sortBy(Object.entries(SHORTHANDS), ([key]) => key.length).reverse()
    .reduce((acc, [shortProp, regProps]) => acc.replaceAll(` ${shortProp}:`, ` ${regProps[0]};:`), code)
    .replaceAll(';:', ':')
  const containsShorthands = !props.inline && ['comp.', 'comp(', 'css(', 'css<', 'css={{'].some((val) => code.includes(val))
  const [shorthands, setShorthands] = useState(containsShorthands)

  return (
    <SCode {...props}>
      <Highlight language={language} code={shorthands ? formattedCode : code} theme={CodeTheme}>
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
      { containsShorthands && (
        <SCodeShortcutsToggle as="label" onClick={() => setShorthands(!shorthands)}>
          <Spacer direction='row' gutter={2}>
            <SCodeShortcutsCheckbox checked={shorthands}  />
            <small>Shorthands</small>
          </Spacer>
        </SCodeShortcutsToggle>
      ) }
    </SCode>
  )
}
