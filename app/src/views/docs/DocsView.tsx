import { useContext } from 'react'

import { Box, Container, Sidebar } from '../../components'
import { NavContext } from '../../context/NavContext'

export const DocsView = () => {
  const { docs } = useContext(NavContext)

  return (
    <>
      <Sidebar />
      <Box css={{ d: 'flex', jc: 'center', h: '100%', ml: [0, 'sidebar'], px: [5, 8], of: 'hidden' }}>
        <Container css={{ maw: '800px', py: 20 }}>
          {docs.map(({ section: DocSection }) => DocSection)}
        </Container>
      </Box>
    </>
  )
}
