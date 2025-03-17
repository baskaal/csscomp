import { FC, MutableRefObject, ReactNode, useContext, useEffect, useState } from 'react'
import { ChevronDown } from 'react-feather'
import { NavLink, useLocation } from 'react-router-dom'

import { NavContext } from '../../context'
import { Box, Spacer } from '../Layout'

type NavProps = {
  items: { content: ReactNode | string; items?: { ref: MutableRefObject<HTMLElement>; title: string, }[]; path: string; }[];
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

  return items?.map((item, index) => (
    <Box key={index}>
      <Box
        css={{
          d: 'flex',
          ai: 'center',
          jc: 'space-between',
          p: 4,
          bdb: 'main',
          bdc: 'grey.80',
          c: pathname === item.path ? 'primary' : 'inherit',
          fw: 'bold',
          us: 'none',
        }}
        onClick={() => toggle(item.path)}
      >
        <NavLink to={item.path}>{item.content}</NavLink>
        {!!item.items?.length && (
          <Box css={{ c: isOpen[item.path] ? 'primary' : null, cur: 'pointer', tf: isOpen[item.path] ? 'rotate(0deg)' : 'rotate(90deg)' }}>
            <ChevronDown size={14} />
          </Box>
        )}
      </Box>

      {!!item.items?.length && isOpen[item.path] && (
        <Spacer css={{ p: 5 }} size={5}>
          {item.items?.map(({ title, ref }, index: number) => (
            <Box css={{ color: index === activeNavIndex ? 'primary' : 'inherit', cursor: 'pointer' }} key={index} onClick={() => ref.current?.scrollIntoView()}>
              {title}
            </Box>
          ))}
        </Spacer>
      )}
    </Box>
  ))
}
