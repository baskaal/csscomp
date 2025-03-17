import { colors, lighten } from '@/core'

import { Theme } from '../../config'

const coralLight = lighten('coral', 10)

export const CodeTheme = {
  plain: {},
  styles: [
    { style: { color: colors.grey[50] }, types: ['script-punctuation', 'punctuation'] },
    { style: { color: coralLight }, types: ['string', 'boolean', 'unit', 'color'] },
    { style: { color: 'coral' }, types: ['number', 'plain'] },
    { style: { color: Theme.colors.secondaryLight }, types: ['keyword', 'operator', 'attr-name'] },
  ]
}
