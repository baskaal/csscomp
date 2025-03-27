/* eslint-disable sort-keys-custom-order/object-keys */

import { render } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { css } from './css'
import { inject, transform } from './index'

const theme = { colors: { primary: 'magenta' } }

vi.mock('string-hash', () => ({
  default: vi.fn(() => '12345')
}))

vi.mock('./index', () => ({
  inject: vi.fn(),
  transform: vi.fn(() => '.cssc-12345 { ... }'),
  useCSS: vi.fn(() => ({ theme }))
}))

describe('css', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should call transform and inject', () => {
    const style = { body: { c: 'red' } }
    const TestSheet = css(style)
    render(<TestSheet />)

    expect(transform).toHaveBeenCalledWith([style], { theme })
    expect(inject).toHaveBeenCalledWith('.cssc-12345 { ... }', '12345')
  })
})
