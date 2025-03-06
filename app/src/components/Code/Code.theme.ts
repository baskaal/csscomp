import { colors, lighten } from '@/core'
import { Theme } from '../../config'

const coralLight = lighten('coral', 10)

export const CodeTheme = {
  'script-punctuation': { color: colors.grey[50] },
  punctuation: { color: colors.grey[50] },
  string: { color: coralLight },
  boolean: { color: coralLight },
  number: { color: 'coral' },
  unit: { color: coralLight },
  color: { color: coralLight },
  keyword: { color: Theme.colors.secondaryDark },
  operator: { color: Theme.colors.secondaryDark },
  'attr-name': { color: Theme.colors.secondaryLight },
}
