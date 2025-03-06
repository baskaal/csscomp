import { useLocation } from 'react-router-dom'
import { FC, PropsWithChildren } from 'react'
import { Sidebar } from '../Sidebar/Sidebar'
import { Box } from '../'

export const Wrapper: FC<PropsWithChildren> = ({ children }) => {
  const { pathname } = useLocation()
  const isHomepage = pathname === '/'

  return isHomepage ? children : (
    <>
      <Sidebar css={{ width: 'sidebar' }} />
      <Box css={({ theme }) => ({ d: 'flex', jc: 'center', w: '100%', h: '100%', ml: [0, null, null, theme.sizes.sidebar], px: [5, null, null, 8], of: 'hidden' })} >
        { children }
      </Box>
    </>
  )
}
