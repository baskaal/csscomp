import { createContext, useState, useEffect, PropsWithChildren } from 'react'
import { Section } from '../components'
import { MdxComponents } from '../docs/mdx.config'
import Docs from '../docs/index'

interface TNavContext {
  docs: [],
  setDocs: Function,
  addDocRefToNav: Function,
  setActiveNavItem: Function,
  activeNavIndex: number | null,
}

export const NavContext = createContext<TNavContext>({})

export const NavProvider = ({ children }: PropsWithChildren) => {
  const [docs, setDocs] = useState<any>([])
  const [activeNavIndex, setActiveNavIndex] = useState<number | null>(null)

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

  const addDocRefToNav = (index: number, ref: any) => {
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
      { children }
    </NavContext.Provider>
  )
}
