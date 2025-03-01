import { useContext } from 'react'
import { Container, Spacer } from '../../components'
import { NavContext } from '../../context/NavContext'

export const DocsView = () => {
  const { docs } = useContext(NavContext)

  return (
    <Container css={{ paddingY: 'xxl', maxWidth: '800px' }}>
      <Spacer size="xxl" css={{ alignItems: 'center' }}>
        { docs.map(({ section: DocSection }) => DocSection) }
      </Spacer>
    </Container>
  )
}
