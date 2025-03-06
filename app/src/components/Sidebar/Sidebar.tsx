import { FC, PropsWithChildren, useContext, useState } from 'react'
import { Home, Menu, X } from 'react-feather'
import { Nav } from '../Nav/Nav'
import { NavContext } from '../../context/NavContext'
import { SSidebar, SSidebarContent, SSidebarToggle, SSidebarCloser } from './Sidebar.styled'

export const Sidebar: FC<PropsWithChildren> = (props) => {
  const [isOpen, setIsOpen] = useState(false)
  const { docs } = useContext(NavContext)

  return (
    <>
      <SSidebar isOpen={isOpen} {...props}>
        <SSidebarToggle onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size="1.25rem" /> : <Menu size="1.25rem" />}
        </SSidebarToggle>
        <SSidebarContent>
          <Nav items={[
            { label: <Home size="1.25rem"/>, 'path': '/' },
            { label: 'Docs', 'path': '/docs', items: docs },
          ]} />
        </SSidebarContent>
      </SSidebar>
      { isOpen && <SSidebarCloser onClick={() => setIsOpen(!isOpen)} /> }
    </>
  )
}
