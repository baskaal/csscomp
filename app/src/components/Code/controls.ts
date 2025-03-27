import { KeyboardEvent } from 'react'

export const controls = (textArea: HTMLTextAreaElement, event: KeyboardEvent<HTMLTextAreaElement>) => {
  if (event.key === 'Tab') {
    event.preventDefault()
    textArea.setRangeText(' '.repeat(2), textArea.selectionStart, textArea.selectionEnd, 'end')
  }

  if (event.key === 'Enter') {
    event.preventDefault()
    const textBeforeCursor = textArea.value.substring(0, textArea.selectionStart)
    const lineStart = textBeforeCursor.lastIndexOf('\n') + 1
    const currentLine = textBeforeCursor.substring(lineStart)
    const indentMatch = currentLine.match(/^(\s*)/)
    const currentIndent = indentMatch ? indentMatch[1] : ''
    textArea.setRangeText('\n' + currentIndent, textArea.selectionStart, textArea.selectionEnd, 'end')
  }
}
