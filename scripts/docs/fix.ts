import { getDocsTheme } from '../../app/src/config'
import { ABBREVIATIONS } from '../../src/constants/abbreviations'
import { VALUES } from '../../src/constants/values'

export const fix = (content: string, section: string) => {
  let newContent = content

  if (section === 'theming') {
    newContent = newContent.replace(/<Code(.|\n)+<\/Code>/, `\`\`\`tsx\nconst theme = ${getDocsTheme()}\n\`\`\``)
  }

  if (section === 'reference') {
    newContent = newContent.replace(/<Table(.|\n)+?<\/Table>/, `| Abbreviation | Properties |\n| --- | --- |${Object.entries(ABBREVIATIONS).reduce((acc, [key, val]) => acc + `\n| ${key} | ${val.join(', ')} |`, '')}`)
    newContent = newContent.replace(/<Table(.|\n)+?<\/Table>/, `| Property | Theme keys |\n| --- | --- |${Object.entries(VALUES).reduce((acc, [key, val]) => acc + `\n| ${key} | ${val.join(', ')} |`, '')}`)
  }

  newContent = newContent.split('\n').filter(line => !line.trim().startsWith('import')).join('\n')

  return newContent
}
