import { useContext } from 'react'
import { Box, Container, Sidebar } from '../../components'
import { NavContext } from '../../context/NavContext'

export const DocsView = () => {
  const { docs } = useContext(NavContext)

  return (
    <>
      <Sidebar />
      <Box css={{ d: 'flex', jc: 'center', h: '100%', ml: [0, 'sidebar'], px: [5, 8], of: 'hidden' }}>
        <Container css={{ py: 20, maw: '800px' }}>
          { docs.map(({ section: DocSection }) => DocSection) }
        </Container>
      </Box>
    </>
  )
}
