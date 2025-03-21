/* eslint-disable sort-keys-custom-order/object-keys */

import { render } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { inject, transform } from './index'
import { keyframes } from './keyframes'

const theme = { colors: { primary: 'magenta' } }

vi.mock('string-hash', () => ({
  default: vi.fn(() => '12345')
}))

vi.mock('./index', () => ({
  inject: vi.fn(),
  transform: vi.fn(() => ' ... '),
  useCSS: vi.fn(() => ({ theme })),
}))

describe('keyframes', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should call transform and inject', () => {
    const style = { body: { c: 'red' } }
    const TestSheet = keyframes(style)
    render(<TestSheet />)

    expect(transform).toHaveBeenCalledWith([style])
    expect(inject).toHaveBeenCalledWith('@keyframes cssc-12345 { ... }')
  })
})
