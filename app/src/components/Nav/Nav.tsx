import { useState, useEffect, useContext, PropsWithChildren, FC, MutableRefObject } from 'react'
import { ChevronDown } from 'react-feather'
import { useLocation } from 'react-router-dom'
import { Box } from '../Layout'
import { NavContext } from '../../context'

type NavProps = PropsWithChildren & {
  type?: string;
  items?: { title: string, ref: MutableRefObject<HTMLElement> }[];
  setIsOpen?: (value: boolean) => void
}

export const Nav: FC<NavProps> = ({ type, children, items, setIsOpen }) => {
  const { activeNavIndex } = useContext(NavContext)
  const { pathname } = useLocation()
  const [isExtended, setIsExtended] = useState(false)

  useEffect(() => {
    setIsExtended(pathname.replace('/', '') === type)
  }, [pathname])

  const handleOnClick = (ref: MutableRefObject<HTMLElement>) => {
    if (setIsOpen) setIsOpen(false)
    ref.current?.scrollIntoView()
  }

  return (
    <Box css={{ mb: 'xs' }}>
      <Box
        css={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 's',
          color: isExtended ? 'green' : 'inherit',
          fontWeight: 'bold'
        }}
      >
        { children }
        { !!items?.length && (
          <Box
            onClick={() => setIsExtended(!isExtended)}
            css={{
              color: isExtended ? 'green' : '',
              cursor: 'pointer',
              transform: isExtended ? 'rotate(0deg)' : 'rotate(90deg)'
            }}
          >
            <ChevronDown size={14} />
          </Box>
        ) }
      </Box>

      { isExtended && items?.map(({ title, ref }, index: number) => (
        <Box key={index} css={{ p: 's', px: 'm', color: index === activeNavIndex ? 'green' : 'inherit', cursor: 'pointer' }} onClick={() => handleOnClick(ref)}>
          { title }
        </Box>
      )) }
    </Box>
  )
}
