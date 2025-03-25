import React from 'react'

import { useKeyframes } from '@/core'

import { SLogo } from './Logo.styled'

export const Logo = () => {
  const { name } = useKeyframes({
    from: {
      bgc: 'primary'
    },
    to: {
      bgc: 'secondary'
    }
  })

  return (
    <SLogo animId={name}>
      <span>css</span>
      <span>comp</span>
    </SLogo>
  )
}
