## Installation

`npm install csscomp`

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

Define a theme for your applicaton and pass it to the `<CSSProvider>` at the root level of your app.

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
    green: '#40a578',
    greenLight: lighten('#40a578', 10),
    greenDark: darken('#40a578', 10),
    coral: '#7bbb6a',
    coralLight: lighten('#7bbb6a', 10),
    coralDark: darken('#7bbb6a', 10),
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
  breakpoints: ['480px', '768px', '1024px', '1200px'],
  rootFontSizes: ['14px', '15px', '16px'],
}

const App = () => {
  return (
    <CSSProvider theme={theme}>
      ...
    </CSSProvider>
  )
}
```

- **fonts** are accessible by `fontFamily`.
- **fontSizes** are accessible by `fontSize`.
- **colors** are accessible by `color` / `backgroundColor` / `borderColor`.
- **spacings** are accessible by `margin` / `padding` / `borderWidth`.
- **sizes** are accessible by `(min/max)Width` / `(min/max)Height` / `flexBasis`.
- **borders** are accessible by `border`.
- **radii** are accessible by `borderRadius`.
- **durations** are accessible by `transition` / `animation`.
- **breakpoints** are used to create responsive styles together with array values, media queries will be created for every value in the array starting with `(min-width: 0px)` followed by your `breakpoints`.
- **rootFontSizes** are used to automatically make the base fontSize of your app responsive, if you like this you can include the `<GlobalStyle />` component in your app or check how `rootFontSizes` is used in the **Global styling** section.
## Creating Components

Creating components works just like any other big CSS-in-JS framework, but with a few benefits:
- **CSS shorthand** properties are supported
- **Theme variables** are accessible by passing keys as string values
- **Responsive styles** are defined by passing arrays of values
- **Color manipulation** can be done by passing strings that follow a certain pattern

Use plain objects with theme variables:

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

Use functions when you need them:

```tsx
const theme = {
  ...,
  presets: {
    disabled: {
      cursor: 'disabled',
      opacity: .4
    }
  }
}

const Input = comp.input(({ theme, disabled }) => ({
  bgc: 'white',
  c: 'green',
  bd: 'main',
  bdc: 'green',
  bdrs: 's',
  p: ['xs', 's', 'm'],
  mb: ['12px', '24px', '36px'],

  ...(disabled && theme.presets.disabled)
}))
```

**Note:** There is currently only support for style objects.
## Using Components

Components are exposed with a `css` prop for inline styling, you can use this prop to override styling in the same way as you define your components. Besides this they also have an `as` prop, that allows you to render your component as any type of element.
Here is an example of these two properties in action.

```tsx
const Box = comp.div({})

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
## Variants

Variants are defined with the second parameter when defining a component.

```tsx
import { comp } from 'csscomp'

const Button = comp.button(
  ...,
  {
    outline: {
      bgc: 'transparent',
      c: 'green',
      bd: 'main',
      bdc: 'green',

      '&:hover': {
        bgc: 'green'
      }
    }
  }
)

const Checkbox = comp.input(
  {
    d: 'flex',
    ai: 'center',
    jc: 'center',
    w: '1rem',
    h: '1rem',
    c: 'green',
    bd: 'main',
    bdc: 'green',

    '&:before': {
      content: '✔',
      visibility: 'hidden'
    }
  },
  {
    checked: {
      '&:before': {
        visibility: 'visible'
      }
    }
  }
)
```

Varients are applied by just setting the property with the name of the variant to true.

```tsx
const App = () => {
  const isChecked = true;

  return (
    <CSSProvider>
      <Checkbox checked={isChecked} />
      <Button outline>Submit</Button>
    </CSSProvider>
  )
}
```
## Global overrides

If you want to override styling of components imported from another project. You need to pass an id as the third parameter of the component definition where you defined them.

```tsx
const Button = comp.button(
  {
    bgc: 'green',
    c: 'white',
  },
  {
    secondary: {
      bgc: 'coral',
      c: 'white',
    }
  },
  'Button'
)
```

And in the new project you can now pass an object to the `comps` property, with a key that matches the id defined in the other project, and an object where `defaults` contains the default styling and `variants` contains variants to add or override.

```tsx
const theme = {
  colors: {
    peach: 'peachpuff',
    magenta: 'magenta',
  }
}

const comps = {
  Button: {
    defaults: {
      bgc: 'peach',
      c: 'white',
    },
    variants: {
      magenta: {
        bgc: 'magenta',
        c: 'white',
      }
    }
  }
}

const App = () => {
  return (
    <CSSProvider theme={theme} comps={comps}>
      <Button>Peach button</Button>
      <Button magenta>Magenta button</Button>
    </CSSProvider>
  )
}
```

## Global styling

You can create global stylesheets by using the `css` function, storing the result as a component and including it in your application.

```tsx
import { CSSProvider, css } from 'csscomp'

const GlobalStyle = css(({ theme }) => ({
  '*': {
    boxSizing: 'border-box'
  },

  ':root': {
    fontSize: theme.rootFontSizes
  },

  a: {
    color: 'inherit',
    textDecoration: 'none',
  }
}))

const App = () => {
  return (
    <CSSProvider theme={theme}>
      <GlobalStyle />
      ...
    </CSSProvider>
  )
}
```