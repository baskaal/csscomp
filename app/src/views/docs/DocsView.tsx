import { useContext } from 'react'
import { Box, Container, Sidebar } from '../../components'
import { NavContext } from '../../context/NavContext'

export const DocsView = () => {
  const { docs } = useContext(NavContext)

  return (
    <>
      <Sidebar />
      <Box css={{ d: 'flex', jc: 'center', w: '100%', h: '100%', ml: [0, null, null, 'sidebar'], px: [5, null, null, 8], of: 'hidden' }}>
        <Container css={{ py: 20, maw: '800px' }}>
          { docs.map(({ section: DocSection }) => DocSection) }
        </Container>
      </Box>
    </>
  )
}
