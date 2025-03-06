## Installation

```bash
npm install csscomp
```

## Theming

Create a theme for your application and pass this to a `<CSSProvider />` in the root of your application as shown in the example below.

The theme you assign here will be merged with the default theme so it's not necessary to define everything listed below.

```tsx
import { CSSProvider, lighten, darken } from 'csscomp'

const Theme = {
  breakpoints: ['320px', '480px', '768px', '1024px', '1200px'],
  fonts: {
    base: "'Noto Sans', sans-serif",
    title: "'Noto Sans', sans-serif"
  },
  fontSizes: {
    s: "0.9em",
    m: "1em",
    l: "1.1em"
  },
  colors: {
    white: darken('white', 5),
    black: lighten('black', 5),
    green: 'springgreen',
    greenLight: lighten('springgreen', 12),
    greenDark: darken('springgreen', 12),
    coral: 'coral',
    coralLight: lighten('coral', 12),
    coralDark: darken('coral', 12),
    purple: 'mediumpurple',
    purpleLight: lighten('mediumpurple', 12),
    purpleDark: darken('mediumpurple', 12)
  },
  space: {
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    7: '1.75rem',
    8: '2rem',
    9: '2.25rem',
    10: '2.5rem',
    11: '2.75rem',
    12: '3rem',
    13: '3.25rem',
    14: '3.5rem',
    15: '3.75rem',
    16: '4rem',
    17: '4.25rem',
    18: '4.5rem',
    19: '4.75rem',
    20: '5rem'
  },
  borders: {
    main: '1px solid',
    thick: '2px solid'
  },
  radii: {
    1: '0.125rem',
    2: '0.25rem',
    3: '0.375rem',
    4: '0.5rem',
    5: '0.625rem',
    6: '0.75rem',
    7: '0.875rem',
    8: '1rem'
  },
  durations: {
    1: '0.25s',
    2: '0.5s',
    3: '0.75s',
    4: '1s',
    5: '1.25s',
    6: '1.5s',
    7: '1.75s',
    8: '2s'
  }
}

const App = () => {
  return (
    <CSSProvider theme={Theme}>
      ...
    </CSSProvider>
  )
}
```

- **fonts** affects the `fontFamily` property.
- **fontSizes** affects the `fontSize` property.
- **colors** affects `color`, `backgroundColor`, `borderColor` etc.
- **spacings** affects `left`, `right`, `top`, `bottom`, `margin`, `padding` etc.
- **sizes** affects `width`, `height`, `size` etc.
- **borders** affects the `border` property.
- **radii** affects the `borderRadius` property.
- **durations** affects `transition`, `animation` etc.
- **breakpoints** are used to create responsive styles together with array values, each value in the array will be defined in a media query based on the defined `breakpoints`, with exception to the first item to keep a mobile first approach.
## Creating Components

Create components by calling a property on the component constructor and pass a styling object to it. This component constructor is equipped with a few useful features:

- **CSS shorthand** properties are supported
- **Theme variables** are accessible by passing keys as string values
- **Responsive styles** are defined by passing arrays of values
- **Color manipulation** can be done by passing strings that follow a certain pattern

Use plain objects:

```tsx
import { comp } from 'csscomp'

const Button = comp.button({
  bgc: 'green',
  c: 'white',
  p: ['xs', 's', 'm'],
  mb: ['12px', '24px', '36px'],

  '&:hover': {
    bgc: '[darken(green, 10)]'
  }
})

const Title = comp.h1({
  ff: 'title',
  fs: ['1rem', '1.25rem', '3.6em'],
  fw: 'bold',
  c: 'green'
})
```

Use functions when needed:

```tsx
import { comp } from 'csscomp'

const Checkbox = comp.input(({ theme, checked }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '2rem',
  height: '2rem',
  border: 'main',
  borderColor: 'green',

  '&:after': {
    content: '""',
    display: checked ? 'block' : 'none',
    width: '80%',
    height: '80%',
    bgc: 'green'
  }
}))
```

**Note:** There is currently only support for style objects.
## Using Components

Components are exposed with a `css` prop for inline styling, you can use this prop to override styling in the same way as you define your components. Besides this they also have an `as` prop, that allows you to render your component as any type of element.
Here is an example of these two properties in action.

```tsx
import { comp } from 'csscomp'
import { Title, Button } from './components'

const Box = comp.div()

const App = () => {
  return (
    <CSSProvider>
      <Box css={{ d: 'flex', jc: 'center', w: '100%', h: '100%', px: ['s', 'm'] }}>
        <Box css={{ w: '100%', maw: 'container' }}>
          <Box css={{ '> * + *': { mt: 's' }, mb: 'm' }}>
            <Box as="img" src="/assets/logo.svg" css={{ path: { fill: 'green' } }} />
            <Title css={{ td: 'underline' }}>Welcome</Title>
            <Title as="h2">To my Application</Title>
          </Box>
          <Button css={{ d: 'flex', w: '100%', ttf: 'uppercase' }}>Log In</Button>
        </Box>
      </Box>
    </CSSProvider>
  )
}
```
## Extending components

Components are extendable, just wrap an existing component in the `comp` constructor and use the return function to add more styling to the extension.

```tsx
import { comp } from 'csscomp'

export const Button = comp.button({
  bgc: 'green',
  c: 'white',

  '&:hover': {
    bgc: 'greenDark'
  }
})

export const ButtonOutline = comp(Button)({
  bgc: 'transparent',
  c: 'green',
  bd: 'main',
  bdc: 'green',

  '&:hover': {
    bgc: 'transparent'
  }
})
```
## Global styling

You can create global stylesheet components with the `css` constructor. Which has the same capabilities as the component constructor.

```tsx
import { CSSProvider, css } from 'csscomp'
import { Theme } from './theme'

export const RootStyle = css(({ rootFontSizes }) => ({
  '*': {
    boxSizing: 'border-box'
  },

  ':root': {
    minHeight: '100%',
    backgroundColor: 'background',
    fontFamily: 'base',
    fontSize: rootFontSizes || '16px',
    '-webkit-font-smoothing': 'antialiased',
    '-moz-osx-font-smoothing': 'grayscale',
  }
}))

const App = () => {
  return (
    <CSSProvider theme={Theme}>
      <RootStyle rootFontSizes={['14px', '15px', '16px']} />
      ...
    </CSSProvider>
  )
}
```
## Keyframes

You can create `keyframes` definitions to use in animations. The keyframes helper injects the definition into the page and returns a generated ID which you can use to set the `animationName` property.

```tsx
import { comp, keyframes } from 'csscomp'

const Spin = keyframes({
  '0%': { transform: 'rotate(0deg)' },
  '100%': { transform: 'rotate(360deg)' }
})

export const Spinner = comp.div({
  display: 'inline-block',
  width: '5rem',
  height: '5rem',
  border: '.5rem solid',
  borderColor: 'green',
  borderBottomColor: 'transparent',
  borderRadius: '100%',
  animation: `${Spin} 1s linear infinite`,
})
```