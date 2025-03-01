import { FC, PropsWithChildren, useEffect } from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { SCode } from './Code.styled'
import { CodeTheme } from './Code.theme'


type CodeProps = PropsWithChildren & {
  content?: string;
  lang?: string
  inline?: boolean
}

export const Code: FC<CodeProps> = ({
  children,
  lang = 'tsx',
  ...props
}) => {
  useEffect(() => {
    console.log('content: ', children?.props?.className.split('-')[1]);
  }, [children])

  return (
    <SCode {...props}>
      <SyntaxHighlighter language={children?.props?.className ? children?.props?.className.split('-')[1] : lang} style={CodeTheme}>
        { children?.props?.children || children }
      </SyntaxHighlighter>
    </SCode>
  )
}
