import { get, isArray, isObject, merge } from 'lodash'

import type { CssCompProps, CssInternalTheme, CssStyleDef, CssStyleObject } from '..'

import { ABBREVIATIONS, SHORTHANDS, VALUES } from '../constants'
import { mutateValue } from '../mutations/mutate'

type CssParse = <Props>(style: CssStyleDef<Props>, props?: CssCompProps<Props, keyof JSX.IntrinsicElements>) => CssStyleObject

export const parse: CssParse = (style, props) => {
  return Object.entries(style).reduce((acc, [prop, val]) => {
    // when value is object return recursive parse function
    if (isObject(val) && !isArray(val)) { return merge({}, acc, { [prop]: parse(val, props) }) }

    // assign properties and treat property as array since abbreviations can target multiple
    const properties = ABBREVIATIONS[prop as keyof typeof ABBREVIATIONS] ?? [prop]

    // treat value as array since responsive values are arrays
    let values: Array<null | number | string> = isArray(val) ? val : [val]

    // for each property
    return merge({}, acc, properties.reduce((acc, property) => {
      // check if property type targets theme values
      const themeKeys = VALUES[property as keyof typeof VALUES] as (keyof CssInternalTheme)[] ?? []

      // check if property type is shorthand property
      const shorthandProps = SHORTHANDS[property as keyof typeof SHORTHANDS]

      // resolve theme values for shorthand property values
      if (shorthandProps) {
        values = values.map((val) => {
          if (typeof val !== 'string') return val

          // TODO:
          // - fix flexible order
          // - fix string split issue for fontFamily
          return val.split(' ').map((splitValue, index) => {
            const shorthandProp = shorthandProps[index]
            const themeKeys = VALUES[shorthandProp as keyof typeof VALUES] as (keyof CssInternalTheme)[] ?? []
            const themeValue = themeKeys.map((themeKey) => get(props?.theme[themeKey], splitValue)).find((value) => value !== undefined)
            return themeValue || splitValue
          }).join(' ')
        })
      }

      // for each value
      return merge({}, acc, values.reduce((acc, value, index) => {
        if (value === null || value === undefined) return acc
        let newValue = value
        let mediaQuery = null

        // resolve theme value
        const themeValue = themeKeys.map((themeKey) => get(props?.theme[themeKey], value)).find((value) => value !== undefined)

        if (typeof value === 'string' && /\{([^]*?)\}/.test(value)) {
          // mutate value when format matches
          newValue = mutateValue(value, themeKeys, props)
        } else if (themeValue) {
          // set value from theme
          newValue = themeValue
        } else if (typeof value === 'number' && (themeKeys.includes('sizes') || themeKeys.includes('space'))) {
          // transform number to pixel value if needed
          newValue = `${value}px`
        }

        // define media query when index !== 0
        if (!!index && !!props?.theme?.breakpoints?.[index - 1]) {
          mediaQuery = `@media (min-width: ${props.theme.breakpoints[index - 1]})` || ''
        }

        return {
          ...acc,
          // define style in media query or at root
          ...(mediaQuery ? { [mediaQuery]: { [property]: newValue } } : { [property]: newValue })
        }
      }, {}))
    }, {}))
  }, {})
}
