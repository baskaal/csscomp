import { FC, PropsWithChildren, useContext, useEffect, useRef } from 'react'
import { useIntersectionObserver } from 'usehooks-ts'

import { NavContext } from '../../context/NavContext'
import { Box } from '../Layout'
import { SSection } from './Section.styled'

type SectionProps = PropsWithChildren & {
  index: number;
}

export const Section: FC<SectionProps> = ({ children, index }) => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { addDocRefToNav, setActiveNavItem } = useContext(NavContext)
  const { isIntersecting, ref } = useIntersectionObserver({
    threshold: 0,
    rootMargin: '0% 0% -75% 0%',
  })

  useEffect(() => {
    if (sectionRef) addDocRefToNav(index, sectionRef)
  }, [sectionRef])

  useEffect(() => {
    if (isIntersecting) setActiveNavItem(index)
  }, [isIntersecting])

  return (
    <SSection ref={sectionRef}>
      <Box ref={ref}>{children}</Box>
    </SSection>
  )
}
