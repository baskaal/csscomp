import { FC, PropsWithChildren, useContext, useEffect, useRef } from 'react'
import { kebabCase } from 'lodash'
import { useIntersectionObserver } from 'usehooks-ts'
import { NavContext } from '../../context/NavContext'
import { Title } from '../Title/Title'
import { SSection, SSectionBody } from './Section.styled'

type SectionProps = PropsWithChildren & {
  title?: string;
  index?: number;
}

export const Section: FC<SectionProps> = ({ children, title, index, ...props }) => {
  const { addDocRefToNav, setActiveNavItem } = useContext(NavContext)
  const { isIntersecting, ref } = useIntersectionObserver({
    threshold: 0,
    rootMargin: '0% 0% -50% 0%',
  })

  const sectionRef = useRef()

  useEffect(() => {
    if (!sectionRef) return

    addDocRefToNav(index, sectionRef)
  }, [sectionRef])
  
  useEffect(() => {
    if (!isIntersecting) return

    setActiveNavItem(index)
  }, [isIntersecting])

  return (
    <SSection {...props} ref={sectionRef}>
      {title && (
        <Title css={{ mb: 'm' }} id={kebabCase(title)}>
          { title }
        </Title>
      )}
      <SSectionBody ref={ref}>{ children }</SSectionBody>
    </SSection>
  )
}
