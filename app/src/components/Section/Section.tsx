import { FC, PropsWithChildren, useContext, useEffect, useRef } from 'react'
import { useIntersectionObserver } from 'usehooks-ts'

import { NavContext } from '../../context/NavContext'
import { Box } from '../Layout'
import { SSection } from './Section.styled'

type SectionProps = PropsWithChildren & {
  index?: number;
  title?: string;
}

export const Section: FC<SectionProps> = ({ children, index, ...props }) => {
  const sectionRef = useRef()
  const { addDocRefToNav, setActiveNavItem } = useContext(NavContext)
  const { isIntersecting, ref } = useIntersectionObserver({
    threshold: 0.25,
    rootMargin: '-10% 0% -10% 0%',
  })

  useEffect(() => {
    if (sectionRef) addDocRefToNav(index, sectionRef)
  }, [sectionRef])

  useEffect(() => {
    if (isIntersecting) setActiveNavItem(index)
  }, [isIntersecting])

  return (
    <SSection {...props} ref={sectionRef}>
      <Box ref={ref}>{children}</Box>
    </SSection>
  )
}
