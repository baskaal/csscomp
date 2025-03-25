#!/usr/bin/env node

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

(() => {
  const __filename = fileURLToPath(import.meta.url)
  const __dirname = path.dirname(__filename)

  const docsDir = path.join(__dirname, '../app/src/docs')
  const outputFile = path.join(__dirname, '../README.md')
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
    const content = fs.readFileSync(filePath, 'utf8')

    // TODO: transform mdx tables into md tables
    if (!content.includes('<Table>')) {
      if (index) {
        concatenatedContent += '\n\n---\n\n'
      }

      concatenatedContent += content
    }
  })

  fs.writeFileSync(outputFile, concatenatedContent)

  return {
    files: mdxFiles,
    outputFile,
    contentLength: concatenatedContent.length
  }
})()
