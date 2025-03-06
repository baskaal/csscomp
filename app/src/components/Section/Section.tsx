import { FC, PropsWithChildren, useContext, useEffect, useRef } from 'react'
import { useIntersectionObserver } from 'usehooks-ts'
import { NavContext } from '../../context/NavContext'
import { SSection, SSectionBody } from './Section.styled'

type SectionProps = PropsWithChildren & {
  title?: string;
  index?: number;
}

export const Section: FC<SectionProps> = ({ children, title, index, ...props }) => {
  const { addDocRefToNav, setActiveNavItem } = useContext(NavContext)
  const { isIntersecting, ref } = useIntersectionObserver({
    threshold: 0.25,
    rootMargin: '-10% 0% -10% 0%',
  })
  
  const sectionRef = useRef()

  useEffect(() => {
    if (sectionRef) addDocRefToNav(index, sectionRef)
  }, [sectionRef])
  
  useEffect(() => {
    if (isIntersecting) setActiveNavItem(index)
  }, [isIntersecting])

  return (
    <SSection {...props} ref={sectionRef}>
      <SSectionBody ref={ref}>{ children }</SSectionBody>
    </SSection>
  )
}
