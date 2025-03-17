import { createContext, Dispatch, MutableRefObject, PropsWithChildren, ReactElement, useEffect, useState } from 'react'

import { Section } from '../components'
import Docs from '../docs/index'
import { MdxComponents } from '../docs/mdx.config'

interface TNavContext {
  activeNavIndex: null | number,
  addDocRefToNav: Function,
  docs: TNavDocs,
  setActiveNavItem: Function,
  setDocs: Dispatch<TNavDocs>,
}

type TNavDocs = { ref?: MutableRefObject<undefined>; section: ReactElement, title: string, }[]

export const NavContext = createContext<TNavContext>({})

export const NavProvider = ({ children }: PropsWithChildren) => {
  const [docs, setDocs] = useState<TNavDocs>([])
  const [activeNavIndex, setActiveNavIndex] = useState<null | number>(null)

  useEffect(() => {
    setDocs(Object.entries(Docs).map(([key, Doc], index) => ({
      title: key,
      section: (
        <Section index={index} key={index}>
          <Doc components={MdxComponents} />
        </Section>
      ),
      index
    })))
  }, [])

  const addDocRefToNav = (index: number, ref: MutableRefObject<undefined>) => {
    const newDocs = [...docs]
    newDocs[index].ref = ref
    setDocs(newDocs)
  }

  const setActiveNavItem = (navIndex: number) => {
    setActiveNavIndex(navIndex)
  }

  return (
    <NavContext.Provider
      value={{
        docs,
        setDocs,
        addDocRefToNav,
        setActiveNavItem,
        activeNavIndex,
      }}
    >
      {children}
    </NavContext.Provider>
  )
}
