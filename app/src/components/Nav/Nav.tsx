import { useState, useEffect, useContext, FC, MutableRefObject, ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { ChevronDown } from 'react-feather'
import { NavLink } from 'react-router-dom'
import { Box, Spacer } from '../Layout'
import { NavContext } from '../../context'

type NavProps = {
  items: {
    label: string | ReactNode;
    path: string;
    items?: { title: string, ref: MutableRefObject<HTMLElement> }[];
  }[];
}

export const Nav: FC<NavProps> = ({ items }) => {
  const { pathname } = useLocation()
  const { activeNavIndex } = useContext(NavContext)
  const [isOpen, setIsOpen] = useState<Record<string, boolean>>({})

  useEffect(() => {
    setIsOpen(items.reduce((acc, item) => ({ ...acc, [item.label]: pathname === item.path }), {}))
  }, [items])

  const toggle = (key: string) => {
    setIsOpen({ ...isOpen, [key]: !isOpen[key] })
  }

  return items?.map((item) => (
    <Box>
      <Box
        onClick={() => toggle(item.label)}
        css={{
          d: 'flex',
          ai: 'center',
          jc: 'space-between',
          fw: 'bold',
          p: 4,
          bdb: 'main',
          bdc: 'grey.85',
          us: 'none',
          c: pathname === item.path ? 'green' : 'inherit'
        }}
      >
        <NavLink to={item.path}>{ item.label }</NavLink>
        { !!item.items?.length && (
          <Box
            css={{
              c: isOpen[item.label] ? 'green' : '',
              cur: 'pointer',
              tf: isOpen[item.label] ? 'rotate(0deg)' : 'rotate(90deg)'
            }}
          >
            <ChevronDown size={14} />
          </Box>
        ) }
      </Box>
      
      { !!item.items?.length && isOpen[item.label] && (
        <Spacer
          size={5}
          css={{
            p: 5,
          }}>
          { item.items?.map(({ title, ref }, index: number) => (
            <Box key={index} css={{ color: index === activeNavIndex ? 'green' : 'inherit', cursor: 'pointer' }} onClick={() => ref.current?.scrollIntoView()}>
              { title }
            </Box>
        )) }
        </Spacer>
      )}
    </Box>
  ))
}
