import { describe, expect, it } from 'vitest'

import type { CssTheme } from '../types'

import { parse } from './parse'

const mockTheme: CssTheme = {
  breakpoints: ['768px', '1024px', '1280px'],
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
  fonts: { main: 'Arial, sans-serif' }
}

const mockProps = {
  theme: mockTheme
}

describe('parse', () => {
  describe('basic properties', () => {
    it('should parse simple CSS properties', () => {
      const style = {
        padding: '10px',
        backgroundColor: 'green',
        color: 'red'
      }

      const result = parse(style)

      expect(result).toEqual({
        padding: '10px',
        backgroundColor: 'green',
        color: 'red'
      })
    })

    it('should handle null and undefined values', () => {
      const style = {
        margin: '10px',
        padding: undefined,
        backgroundColor: null,
        color: 'red'
      }

      const result = parse(style)

      expect(result).toEqual({
        margin: '10px',
        color: 'red'
      })
    })
  })

  describe('abbreviations', () => {
    it('should expand abbreviations to full property names', () => {
      const style = {
        d: 'flex',
        ai: 'center',
        jc: 'center',
        w: '100%',
        h: '200px'
      }

      const result = parse(style)

      expect(result).toEqual({
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '200px'
      })
    })

    it('should handle abbreviations that expand to multiple properties', () => {
      const style = {
        size: '100px',
        m: '10px',
        p: '20px'
      }

      const result = parse(style)

      expect(result).toEqual({
        width: '100px',
        height: '100px',
        margin: '10px',
        padding: '20px'
      })
    })
  })

  describe('theme resolution', () => {
    it('should resolve theme values for colors', () => {
      const style = {
        backgroundColor: 'secondary',
        color: 'primary'
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({
        backgroundColor: 'cyan',
        color: 'magenta'
      })
    })

    it('should resolve theme values for space', () => {
      const style = {
        margin: 2,
        padding: 3
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({
        margin: '0.5rem',
        padding: '1rem'
      })
    })

    it('should fallback to original value when theme value not found', () => {
      const style = {
        padding: '999',
        color: 'unknown-color'
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({
        padding: '999',
        color: 'unknown-color'
      })
    })
  })

  describe('number to pixel conversion', () => {
    it('should convert numbers to pixels for size properties', () => {
      const style = {
        width: 100,
        height: 200,
        padding: 10
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({
        width: '100px',
        height: '200px',
        padding: '10px'
      })
    })

    it('should not convert numbers for non-size properties', () => {
      const style = {
        opacity: 0.5,
        zIndex: 100
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({
        opacity: 0.5,
        zIndex: 100
      })
    })
  })

  describe('responsive', () => {
    it('should handle responsive arrays', () => {
      const style = {
        width: ['100%', '50%', '25%']
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({
        width: '100%',
        '@media (min-width: 768px)': {
          width: '50%'
        },
        '@media (min-width: 1024px)': {
          width: '25%'
        }
      })
    })

    it('should handle responsive arrays with theme values', () => {
      const style = {
        padding: ['2', '3', '4']
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({
        padding: '0.5rem',
        '@media (min-width: 768px)': {
          padding: '1rem'
        },
        '@media (min-width: 1024px)': {
          padding: '1.5rem'
        }
      })
    })
  })

  describe('shorthands', () => {
    it('should handle margin shorthand', () => {
      const style = {
        margin: '1 2 1 2'
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({
        margin: '0.25rem 0.5rem 0.25rem 0.5rem'
      })
    })

    it('should handle padding shorthand', () => {
      const style = {
        padding: '1 2'
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({
        padding: '0.25rem 0.5rem'
      })
    })

    it('should handle border shorthand', () => {
      const style = {
        border: '1px solid primary'
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({
        border: '1px solid magenta'
      })
    })
  })

  describe('mutations', () => {
    it('should handle darken function', () => {
      const style = {
        backgroundColor: '{darken(primary,10)}'
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({ backgroundColor: 'rgb(204, 0, 204)' })
    })

    it('should handle rgba function', () => {
      const style = {
        backgroundColor: '{rgba(primary,0.25)}'
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({ backgroundColor: 'rgba(255, 0, 255, 0.25)' })
    })

    it('should handle space function', () => {
      const style = {
        padding: '{space(16)}'
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({ padding: '4rem' })
    })
  })

  describe('nested objects', () => {
    it('should handle nested style objects', () => {
      const style = {
        '&:hover': {
          backgroundColor: 'yellow'
        },
        '&:focus': {
          outline: '2px solid red'
        }
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({
        '&:hover': {
          backgroundColor: 'yellow'
        },
        '&:focus': {
          outline: '2px solid red'
        }
      })
    })

    it('should handle deeply nested objects', () => {
      const style = {
        '&:hover': {
          '&:active': {
            color: 'red'
          }
        }
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({
        '&:hover': {
          '&:active': {
            color: 'red'
          }
        }
      })
    })
  })

  describe('complex objects', () => {
    it('should handle complex style objects with multiple features', () => {
      const style = {
        d: 'flex',
        ai: 'center',
        jc: 'center',
        gap: '{space(2.5)}',
        w: ['100%', 'auto'],
        p: '4 16',
        bgc: '{darken(primary,40)}',
        bd: '1px solid primary',
        bdrs: 4,
        c: 'primary',
        fw: 500,
        ttf: 'uppercase',
        trns: 'all .4s ease',
        cur: 'pointer',
        tsh: '0 0 5px {rgba(primary, .25)}',
        bsh: '0 0 10px {rgba(primary, .25)}',

        '&:hover': {
          bgc: 'primary',
          bdrs: '50px',
          c: '{darken(primary,40)}',
          tsh: '0 0 5px {rgba(black, .25)}'
        }
      }

      const result = parse(style, mockProps)

      expect(result).toEqual({
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.625rem',
        width: '100%',
        padding: '1.5rem 16',
        backgroundColor: 'rgb(51, 0, 51)',
        border: '1px solid magenta',
        borderRadius: 4,
        boxShadow: '0 0 10px rgba(255, 0, 255, 0.25)',
        color: 'magenta',
        fontWeight: 500,
        textTransform: 'uppercase',
        textShadow: '0 0 5px rgba(255, 0, 255, 0.25)',
        transition: 'all .4s ease',
        cursor: 'pointer',

        '&:hover': {
          backgroundColor: 'magenta',
          borderRadius: '50px',
          color: 'rgb(51, 0, 51)',
          textShadow: '0 0 5px rgba(0, 0, 0, 0.25)',
        },

        '@media (min-width: 768px)': {
          width: 'auto',
        }
      })
    })
  })

  describe('edge cases', () => {
    it('should handle empty style object', () => {
      const style = {}

      const result = parse(style)

      expect(result).toEqual({})
    })

    it('should handle style object with only null/undefined values', () => {
      const style = {
        backgroundColor: undefined,
        color: null
      }

      const result = parse(style)

      expect(result).toEqual({})
    })

    it('should handle unknown properties', () => {
      const style = {
        unknownProp: 'value'
      }

      const result = parse(style)

      expect(result).toEqual({
        unknownProp: 'value'
      })
    })

    it('should handle empty arrays', () => {
      const style = {
        width: []
      }

      const result = parse(style)

      expect(result).toEqual({})
    })

    it('should handle arrays with null/undefined values', () => {
      const style = {
        width: [null, undefined, '100px']
      }

      const result = parse(style)

      expect(result).toEqual({
        width: '100px'
      })
    })
  })
})
