import { NavLink } from 'react-router-dom'
import { Logo, Container, Spacer, Title, Button, Button2, ButtonOutline } from '../../components'
import { SHome } from './Home.styled'

export const HomeView = () => {
  return (
    <SHome>
      <Container css={{ justifyContent: 'center', maxWidth: 'auto', paddingX: 'm' }}>
        <Spacer size="xxxl">
          <Spacer size="xs" css={{ alignItems: 'center' }}>
            <Logo />
            <Spacer size="xs" css={{ textAlign: 'center' }}>
              <Title as="h5">
                custom CSS-in-JS framework
              </Title>
            </Spacer>
          </Spacer>
          <Spacer css={{ flexDirection: 'row', justifyContent: 'center' }}>
            <NavLink to="/docs">
              <Button test>Docs</Button>
            </NavLink>
          </Spacer>
        </Spacer>
      </Container>
    </SHome>
  )
}
