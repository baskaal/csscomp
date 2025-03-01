import { useLocation } from 'react-router-dom'
import { FC, PropsWithChildren } from 'react'
import { Sidebar } from '../Sidebar/Sidebar'
import { Box } from '../'

export const Wrapper: FC<PropsWithChildren> = ({ children }) => {
  const { pathname } = useLocation()
  const isHomepage = pathname === '/'
  const sidebarWidth = 280

  return isHomepage
    ? children
    : (
      <>
        <Sidebar css={{ width: sidebarWidth }} />
        <Box
          css={{
            d: 'flex',
            jc: 'center',
            w: '100%',
            h: '100%',
            ml: [0, null, null, sidebarWidth],
            p: ['l', 'xl', 'xxl', 'xxxl'],
            of: 'hidden'
          }}
        >
          { children }
        </Box>
      </>
    )
}
