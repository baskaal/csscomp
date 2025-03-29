/* eslint-disable sort-keys-custom-order/object-keys */

import { describe, expect, it } from 'vitest'

import type { CssCompProps } from '../types'

import { merge, transform } from './index'

const mockTheme = {
  breakpoints: [
    '768px',
    '1024px',
    '1280px'
  ],
  colors: {
    primary: 'magenta',
    secondary: 'cyan'
  },
  space: {
    1: '0.25rem',
    2: '0.5rem',
    3: '1rem',
    4: '1.5rem',
    5: '3rem'
  },
}

const mockProps: CssCompProps<unknown, unknown> = {
  theme: mockTheme
}

describe('transform', () => {
  it('should transform style definitions into CSS', () => {
    const styles = [
      // test style object
      {
        // test prefixed property
        display: 'flex',
        // test normal property
        alignItems: 'center',
        // test abbreviation property
        jc: 'center',
        // test theme value
        bgc: 'primary',
        // test non-theme value
        c: '#ffffff',
        // test responsive theme values
        pb: [1, 2, 3],
        // test responsive non-theme values
        mb: [null, '25px', '50px'],
        // test shorthand theme values
        p: '1 2',
        // test shorthand non-theme values
        m: '100px 200px',
        // test multi property theme value
        py: 5,
        // test multi property non-theme value
        my: '50px',
        // test mutation
        mr: '{space(20)}',
        // test numeric value to pixel value
        t: 100,
        // test shorthand with mutation
        bd: '1px solid {darken(primary, 1)}',
        // test property that will be overridden
        cur: 'auto',

        // test pseudo-element
        '&:after': {
          content: '""',
          op: 0.25
        },

        // test nested selector
        span: {
          color: 'secondary'
        },

        '&:hover': {
          // test chained pseudo-element
          '&:after': {
            op: 1
          },

          // test deep nested selector
          span: {
            color: '{darken(secondary, 5)}'
          }
        },
      },
      // test style function
      () => ({
        // test overridden property
        cur: 'pointer'
      }),
      // test falsy style definitions
      null,
      undefined,
      () => null,
      () => undefined,
      '',
      0,
    ]

    const style = merge([styles], mockProps)
    const result = transform(style, 'test')

    expect(result).toEqual(
      '.test {\n' +
      '  display: -webkit-box;\n' +
      '  display: -moz-box;\n' +
      '  display: -ms-flexbox;\n' +
      '  display: -webkit-flex;\n' +
      '  display: flex;\n' +
      '  align-items: center;\n' +
      '  justify-content: center;\n' +
      '  background-color: magenta;\n' +
      '  color: #ffffff;\n' +
      '  padding-bottom: 3rem;\n' +
      '  padding: 0.25rem 0.5rem;\n' +
      '  margin: 100px 200px;\n' +
      '  padding-top: 3rem;\n' +
      '  margin-top: 50px;\n' +
      '  margin-bottom: 50px;\n' +
      '  margin-right: 5rem;\n' +
      '  top: 100px;\n' +
      '  border: 1px solid rgb(250, 0, 250);\n' +
      '  cursor: pointer;\n' +
      '  -webkit-box-align: center;\n' +
      '  -webkit-box-pack: center;\n' +
      '}\n' +
      '@media (min-width: 768px) {\n' +
      '  .test {\n' +
      '    padding-bottom: 0.5rem;\n' +
      '    margin-bottom: 25px;\n' +
      '  }\n' +
      '}\n' +
      '@media (min-width: 1024px) {\n' +
      '  .test {\n' +
      '    padding-bottom: 1rem;\n' +
      '    margin-bottom: 50px;\n' +
      '  }\n' +
      '}\n' +
      '.test:after {\n' +
      '  content: "";\n' +
      '  opacity: 0.25;\n' +
      '}\n' +
      '.test span {\n' +
      '  color: cyan;\n' +
      '}\n' +
      '.test:hover:after {\n' +
      '  opacity: 1;\n' +
      '}\n' +
      '.test:hover span {\n' +
      '  color: rgb(0, 229, 230);\n' +
      '}\n'
    )
  })
})
