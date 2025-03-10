import { get, isArray, isObject, merge } from 'lodash'
import { mutateValue } from '../mutations/mutate'
import { ABBREVIATIONS, VALUES, SHORTHANDS } from '../constants'
import type { CssStyleDef, CssInternalTheme, CssStyleObject } from '..'

type CssParse = <Props>(style: CssStyleDef<Props>, props?: { theme: CssInternalTheme }) => CssStyleObject

export const parse: CssParse = (style, props) => {
  return Object.entries(style).reduce((acc, [prop, val]) => {
    // when value is object return recursive parse function
    if (isObject(val) && !isArray(val)) { return merge({}, acc, { [prop]: parse(val, props) }) }
    
    // assign properties and treat property as array since abbreviations can target multiple
    const properties = ABBREVIATIONS[prop as keyof typeof ABBREVIATIONS] ?? [prop]
    
    // treat value as array since responsive values are arrays
    let values: Array<string | number | null> = isArray(val) ? val : [val]

    // for each property
    return merge({}, acc, properties.reduce((acc, property) => {
      // check if property type targets theme values
      const themeKey = VALUES[property as keyof typeof VALUES] as keyof CssInternalTheme ?? null
      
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
            const themeKey = VALUES[shorthandProp as keyof typeof VALUES] as keyof CssInternalTheme
            return get(props?.theme[themeKey], splitValue) || splitValue
          }).join(' ')
        })
      }

      // for each value
      return merge({}, acc, values.reduce((acc, value, index) => {
        if (value === null || value === undefined) return acc
        let newValue = value
        let mediaQuery = null

        let themeValue = get(props?.theme[themeKey], value)

        if (typeof value === 'string' && /^\{([^]*?)\}$/.test(value)) {
          // mutate value when format matches
          newValue = mutateValue(value, themeKey, props)
        } else if (themeValue) {
          // set value from theme
          newValue = themeValue
        } else if ((themeKey === 'sizes' || themeKey === 'space') && typeof value === 'number') {
          // transform number to pixel value if needed
          newValue = `${value}px`
        }

        // define media query when index !== 0
        if (!!index && !!props?.theme?.breakpoints?.[index - 1]) {
          mediaQuery = `@media (min-width: ${props.theme.breakpoints[index - 1]})` || ''
        }

        return {
          ...acc,
          // define style at root
          ...(!mediaQuery && { [property]: newValue }),
          // define style in media query
          ...(mediaQuery && { [mediaQuery]: { [property]: newValue } })
        }
      }, {}))
    }, {}))
  }, {})
}