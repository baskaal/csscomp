import React from 'react'

import { useKeyframes } from '@/core'

import { SLogo } from './Logo.styled'

export const Logo = () => {
  const { id } = useKeyframes({
    from: {
      bgc: 'primary'
    },
    to: {
      bgc: 'secondary'
    }
  })

  return (
    <SLogo animId={id}>
      <span>css</span>
      <span>comp</span>
    </SLogo>
  )
}
