import { useContext, useState } from 'react'
import { Home, Menu, X } from 'react-feather'
import { Nav } from '../Nav/Nav'
import { NavContext } from '../../context/NavContext'
import { SSidebar, SSidebarToggle, SSidebarCloser } from './Sidebar.styled'
import { Box } from '../Layout'

export const Sidebar = (props) => {
  const [isOpen, setIsOpen] = useState(false)
  const { docs } = useContext(NavContext)

  return (
    <>
      <SSidebar isOpen={isOpen} {...props}>
        <SSidebarToggle onClick={() => setIsOpen(!isOpen)}>
          { isOpen ? <X size="1.25rem" /> : <Menu size="1.25rem" /> }
        </SSidebarToggle>
        <Box css={{ d: 'flex', fxd: 'column', ofy: 'auto' }}>
          <Nav items={[
            { content: <Home size="1.25rem"/>, 'path': '/' },
            { content: 'Docs', 'path': '/docs', items: docs },
          ]} />
        </Box>
      </SSidebar>
      { isOpen && <SSidebarCloser onClick={() => setIsOpen(!isOpen)} /> }
    </>
  )
}
