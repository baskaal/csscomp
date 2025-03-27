import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import { fix } from './fix'

(() => {
  const __filename = fileURLToPath(import.meta.url)
  const __dirname = path.dirname(__filename)

  const docsDir = path.join(__dirname, '../../app/src/docs')
  const outputFile = path.join(__dirname, '../../README.md')
  const allFiles = fs.readdirSync(docsDir)
  const mdxFiles = allFiles.filter(file => file.endsWith('.mdx'))

  mdxFiles.sort((a, b) => {
    const aNum = parseInt(a.match(/^(\d+)-/)?.[1] || '0')
    const bNum = parseInt(b.match(/^(\d+)-/)?.[1] || '0')
    return aNum - bNum
  })

  let concatenatedContent = ''

  mdxFiles.forEach((file, index) => {
    const filePath = path.join(docsDir, file)
    let content = fs.readFileSync(filePath, 'utf8')

    if (index) {
      concatenatedContent += '\n\n---\n\n'
    }

    if (file === '2-theming.mdx') {
      content = fix(content, 'theming')
    }

    if (file === '8-reference.mdx') {
      content = fix(content, 'reference')
    }

    concatenatedContent += content
  })

  fs.writeFileSync(outputFile, concatenatedContent)
})()
