import { useState, useEffect, useContext, FC, MutableRefObject, ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { ChevronDown } from 'react-feather'
import { NavLink } from 'react-router-dom'
import { Box, Spacer } from '../Layout'
import { NavContext } from '../../context'

type NavProps = {
  items: { content: string | ReactNode; path: string; items?: { title: string, ref: MutableRefObject<HTMLElement> }[]; }[];
}

export const Nav: FC<NavProps> = ({ items }) => {
  const { pathname } = useLocation()
  const { activeNavIndex } = useContext(NavContext)
  const [isOpen, setIsOpen] = useState<Record<string, boolean>>({})

  useEffect(() => {
    setIsOpen(items.reduce((acc, item) => ({ ...acc, [item.path]: pathname === item.path }), {}))
  }, [items])

  const toggle = (key: string) => {
    setIsOpen({ ...isOpen, [key]: !isOpen[key] })
  }

  return items?.map((item) => (
    <Box>
      <Box
        onClick={() => toggle(item.path)}
        css={{
          d: 'flex',
          ai: 'center',
          jc: 'space-between',
          fw: 'bold',
          p: 4,
          c: pathname === item.path ? 'primary' : 'inherit',
          bdb: 'main',
          bdc: 'grey.87',
          us: 'none',
        }}
      >
        <NavLink to={item.path}>{ item.content }</NavLink>
        {!!item.items?.length && (
          <Box css={{ c: isOpen[item.path] ? 'primary' : null, tf: isOpen[item.path] ? 'rotate(0deg)' : 'rotate(90deg)', cur: 'pointer' }}>
            <ChevronDown size={14} />
          </Box>
        )}
      </Box>
      
      {!!item.items?.length && isOpen[item.path] && (
        <Spacer size={5} css={{ p: 5 }}>
          {item.items?.map(({ title, ref }, index: number) => (
            <Box key={index} css={{ color: index === activeNavIndex ? 'primary' : 'inherit', cursor: 'pointer' }} onClick={() => ref.current?.scrollIntoView()}>
              { title }
            </Box>
          ))}
        </Spacer>
      )}
    </Box>
  ))
}
