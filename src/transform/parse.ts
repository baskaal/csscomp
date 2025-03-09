import { get, isArray, isObject, merge } from 'lodash'
import { mutateValue } from '../mutations/mutate'
import { ABBREVIATIONS, VALUES } from '../constants'
import type { CssStyleDef, CssInternalTheme, CssStyleObject } from '..'

type CssParse = <Props>(style: CssStyleDef<Props>, props?: { theme: CssInternalTheme }) => CssStyleObject

export const parse: CssParse = (style, props) => {
  return Object.entries(style).reduce((acc, [prop, val]) => {
    // when value is object return recursive parse function
    if (isObject(val) && !isArray(val)) { return merge({}, acc, { [prop]: parse(val, props) }) }

    // assign properties and treat property as array since abbreviations can target multiple
    const properties = ABBREVIATIONS[prop as keyof typeof ABBREVIATIONS] ?? [prop]

    // treat value as array since responsive values are arrays
    const values: Array<string | null> = isArray(val) ? val : [val]

    // for each property
    return merge({}, acc, properties.reduce((acc, property) => {
      // check if property type targets theme values
      const themeKey = VALUES[property as keyof typeof VALUES] as keyof CssInternalTheme ?? null

      // for each value
      return merge({}, acc, values.reduce((acc, value, index) => {
        if (value === null || value === undefined) return acc
        // get value from theme
        const themeValue: string | null = themeKey && props?.theme && get(props.theme[themeKey], value)
        // mutate value when format matches
        const mutatedValue = /^\[([^]*?)\]$/.test(value) ? mutateValue(value, themeKey, props) : null
        // define media query when index !== 0
        const mediaQuery = (!!index && !!props?.theme?.breakpoints.length && `@media (min-width: ${props.theme.breakpoints[index - 1]})`) || ''
        // transform number to pixel value if needed
        const pxValue = (themeKey === 'sizes' || themeKey === 'space') && typeof value === 'number' ? `${value}px` : null

        return {
          ...acc,
          // define style at root
          ...(!mediaQuery && { [property]: themeValue ?? mutatedValue ?? pxValue ?? value }),
          // define style in media query
          ...(mediaQuery && { [mediaQuery]: { [property]: themeValue ?? mutatedValue ?? pxValue ?? value } })
        }
      }, {}))
    }, {}))
  }, {})
}