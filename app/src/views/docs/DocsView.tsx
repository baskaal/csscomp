import { useContext } from 'react'
import { Container } from '../../components'
import { NavContext } from '../../context/NavContext'

export const DocsView = () => {
  const { docs } = useContext(NavContext)

  return (
    <Container css={{ py: 20, maw: '800px' }}>
      { docs.map(({ section: DocSection }) => DocSection) }
    </Container>
  )
}
