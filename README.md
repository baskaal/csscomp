## Installation

```bash
npm install csscomp
```

## How it works

This package turns this:

```tsx
import { CSSProvider, comp } from 'csscomp'

const theme = {
  colors: { green: 'springgreen', white: '#fafafa' },
  space: { xs: '0.75rem', s: '1rem', m: '1.25rem' },
  breakpoints: ['768px', '1024px', '1200px', '1440px']
}

const Button = comp.button({
  bgc: 'green',
  c: 'white',
  p: ['xs', 's', 'm'],
  mb: ['12px', '24px', '36px'],
})

const App = () => {
  return (
    <CSSProvider theme={theme}>
      <Button>Click me</Button>
    </CSSProvider>
  )
}
```

Into this:

```html
<body>
  <button class="PyGvNMMEmfnrAwknPQFJ">Click me</button>
</body>
```

```css
.PyGvNMMEmfnrAwknPQFJ {
  background-color: 'springgreen',
  color: '#fafafa',
  padding: 0.75rem;
  margin-bottom: 12px;
}

@media (min-width: 768px) {
  .PyGvNMMEmfnrAwknPQFJ {
    padding: 1rem;
    margin-bottom: 24px;
  }
}

@media (min-width: 1024px) {
  .PyGvNMMEmfnrAwknPQFJ {
    padding: 1.25rem;
    margin-bottom: 36px;
  }
}
```

## Theming

Create a theme for your application and pass this to a `<CSSProvider />` in the root of your application as shown in the example below.

The theme you assign here will be merged with the default theme so it's not necessary to define everything listed below.

```tsx
import { CSSProvider, lighten, darken } from 'csscomp'

export const theme = {
  fonts: {
    base: "'Noto Sans', sans-serif",
    title: "'Noto Sans', sans-serif",
    code: "'Fira Code', sans-serif"
  },
  fontSizes: {
    s: '0.9em',
    m: '1em',
    l: '1.1em'
  },
  colors: {
    white: darken('white', 5),
    black: lighten('black', 5),
    green: 'SpringGreen'
    greenLight: lighten('SpringGreen', 12)
    greenDark: darken('SpringGreen', 12)
    coral: 'Coral'
    coralLight: lighten('Coral', 12)
    coralDark: darken('Coral', 12)
    purple: 'MediumPurple'
    purpleLight: lighten('MediumPurple', 12)
    purpleDark: darken('MediumPurple', 12)
  },
  space: {
    xs: '0.5rem',
    s: '0.75rem',
    m: '1rem',
    l: '1.25rem',
    xl: '1.5rem',
  },
  sizes: {
    m: '800px',
    l: '1000px',
    xl: '1400px',
  },
  borders: {
    main: '1px solid',
    thick: '2px solid'
  },
  radii: {
    xs: '0.075rem',
    s: '0.125rem',
    m: '0.25rem',
    l: '0.5rem',
    xl: '1rem'
  },
  durations: {
    s: '0.25s',
    m: '0.50s',
    l: '0.75s'
  },
  breakpoints: ['480px', '768px', '1024px', '1200px']
}

const App = () => {
  return (
    <CSSProvider theme={theme}>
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
- **durations** affects the `transition`, `animation` etc.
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

export const Button = comp.button(
  {
    bgc: 'green',
    c: 'white',

    '&:hover': {
      bgc: 'greenDark'
    }
  }
)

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

export const RootStyle = css(({ rootFontSizes }) => ({
  '*': {
    boxSizing: 'border-box'
  },

  ':root': {
    fontSize: rootFontSizes || '16px',
    backgroundColor: 'background'
  }
}))

const App = () => {
  return (
    <CSSProvider theme={theme}>
      <RootStyle rootFontSizes={['14px', '15px', '16px']} />
      ...
    </CSSProvider>
  )
}
```