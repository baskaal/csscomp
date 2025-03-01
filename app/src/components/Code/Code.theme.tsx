import { colors } from '@/core'

const greyLight = colors.grey[20]
const greyMedium = colors.grey[50]

const blockStyling = {
  color: colors.grey[40],
  lineHeight: 1.5,
  padding: '1rem',
  wordSpacing: 'normal',
  whiteSpace: 'pre',
  wordBreak: 'normal',
  MozTabSize: '4',
  OTabSize: '4',
  tabSize: '4',
  WebkitHyphens: 'none',
  MozHyphens: 'none',
  msHyphens: 'none',
  hyphens: 'none'
}

export const CodeTheme = {
  'code[class*="language-"]': {
    ...blockStyling,
    padding: 0
  },
  'pre[class*="language-"]': {
    ...blockStyling
  },
  selector: {
    color: colors.coral
  },
  tag: {
    color: colors.coral
  },
  unit: {
    color: colors.coralLight
  },
  number: {
    color: colors.coralLight
  },
  string: {
    color: colors.coralLight
  },
  keyword: {
    color: colors.purpleLight
  },
  operator: {
    color: colors.purpleLight
  },
  boolean: {
    color: colors.coralLight
  },
  comment: {
    color: greyMedium
  },
  punctuation: {
    color: greyMedium
  },
  function: {
    color: greyLight
  },
  imports: {
    color: greyLight
  },
  property: {
    color: greyLight
  },
  'property-access': {
    color: greyLight
  },
  'attr-name': {
    color: greyLight
  },
  'attr-value': {
    color: greyMedium
  },
  script: {
    color: colors.coral
  },
  'script-punctuation': {
    color: greyMedium
  },
  'maybe-class-name': {
    color: colors.white
  },
  'plain-text': {
    color: greyLight
  },
  'language-javascript': {
    color: greyLight
  },
  italic: {
    fontStyle: 'italic'
  },
  bold: {
    fontWeight: 'bold'
  }
}
