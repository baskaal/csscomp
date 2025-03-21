/* eslint-disable sort-keys-custom-order/object-keys */

import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { comp } from './comp'

describe('comp', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('tags', () => {
    it('should render the correct elements', () => {
      ['div', 'span', 'p', 'h1', 'a', 'button', 'input'].forEach((tag: keyof JSX.IntrinsicElements) => {
        const Component = comp[tag]({})
        render(<Component data-testid={`${tag}-test`} />)

        const element = screen.getByTestId(`${tag}-test`)
        expect(element.tagName.toLowerCase()).toBe(tag.toLowerCase())
      })
    })

    it('should use "as" prop to render different element', () => {
      const Component = comp.button({})
      render(<Component as='a' data-testid='button-test' />)

      const element = screen.getByTestId('button-test')
      expect(element.tagName.toLowerCase()).toBe('a')
    })

    it('should render with generated id and additional classNames', () => {
      const Component = comp.div({})
      render(<Component className='test-class-1 test-class-2' data-testid='div-test' />)

      const element = screen.getByTestId('div-test')
      expect(element.className).toContain('cssc-')
      expect(element.className).toContain('test-class-1')
      expect(element.className).toContain('test-class-2')
    })

    it('should generate unique classNames based on props', () => {
      const Component1 = comp.div({ c: 'red' })
      const Component2 = comp.div({ c: 'red' })
      const Component3 = comp.div({ c: 'green' })

      render(<Component1>Component1</Component1>)
      render(<Component2>Component2</Component2>)
      render(<Component3>Component3</Component3>)

      const firstClassName = screen.getByText('Component1').className
      const secondClassName = screen.getByText('Component2').className
      const thirdClassName = screen.getByText('Component3').className

      expect(firstClassName).toEqual(secondClassName)
      expect(firstClassName).not.toEqual(thirdClassName)
    })
  })

  describe('extend', () => {
    it('should extend a component', () => {
      const Component1 = comp.div({ c: 'red' })
      const Component2 = comp(Component1)({ c: 'red', bgc: 'green' })

      expect(Component2.tag).toEqual(Component1.tag)
      expect(Component2.styles).toEqual([{ c: 'red' }, { c: 'red', bgc: 'green' }])
    })
  })
})
