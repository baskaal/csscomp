import { FC, PropsWithChildren, useContext, useEffect, useRef } from 'react'
import { useIntersectionObserver } from 'usehooks-ts'
import { NavContext } from '../../context/NavContext'
import { SSection } from './Section.styled'
import { Box } from '../Layout'

type SectionProps = PropsWithChildren & {
  title?: string;
  index?: number;
}

export const Section: FC<SectionProps> = ({ children, title, index, ...props }) => {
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
      <Box ref={ref}>{ children }</Box>
    </SSection>
  )
}
