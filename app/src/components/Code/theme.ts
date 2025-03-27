import { colors } from '@/core'

import { Theme } from '../../config'

export const CodeTheme = {
  styles: [
    { style: { color: colors.grey[40] }, types: ['script-punctuation', 'punctuation', 'operator', 'keyword'] },
    { style: { color: colors.grey[10] }, types: ['attr-name', 'function', 'imports'] },
    { style: { color: Theme.colors.secondaryLight }, types: ['string', 'boolean', 'unit', 'color'] },
    { style: { color: Theme.colors.secondary }, types: ['number', 'plain'] },
    { style: { color: Theme.colors.primary }, types: ['class-name', 'maybe-class-name'] },
  ]
}
