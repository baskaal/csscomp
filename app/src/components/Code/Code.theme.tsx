import { colors } from '@/core'

export const CodeTheme = {
  'pre[class*="language-"]': {
    padding: '1rem',
    color: colors.grey[25],
    lineHeight: 1.5,
  },

  string: { color: colors.coralLight },
  boolean: { color: colors.coralLight },
  number: { color: colors.coralLight },
  unit: { color: colors.coralLight },
  color: { color: colors.coralLight },
  keyword: { color: colors.purpleLight },
  operator: { color: colors.purpleLight },
  'attr-name': { color: colors.grey[5] },
  'script-punctuation': { color: colors.grey[50] },
  punctuation: { color: colors.grey[50] },
}
