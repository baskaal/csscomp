import { FC, PropsWithChildren } from 'react'
import { Prism } from 'react-syntax-highlighter'
import { SCode } from './Code.styled'
import { CodeTheme } from './Code.theme'

type CodeProps = PropsWithChildren & {
  content?: string;
  lang?: string
  inline?: boolean
}

export const Code: FC<CodeProps> = ({ children, lang = 'tsx', ...props }) => {
  const language = children?.props?.className.split('-')[1] || lang

  return (
    <SCode {...props}>
      <Prism language={language} style={CodeTheme}>
        { children?.props?.children || children }
      </Prism>
    </SCode>
  )
}
