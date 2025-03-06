import { NavLink } from 'react-router-dom'
import { Logo, Container, Spacer, Button, Code } from '../../components'
import { SHome } from './Home.styled'

export const HomeView = () => {
  return (
    <SHome>
      <Container css={{ jc: 'center', maw: 'auto', px: 2 }}>
        <Spacer size={10} css={{ ai: 'center' }}>
          <Spacer size={2} css={{ ai: 'center' }}>
            <Logo />
            <p><strong>custom CSS-in-JS framework</strong></p>
          </Spacer>
          <NavLink to="/docs">
            <Button>
              <Code css={{ fs: '1em' }}>{'<Docs />'}</Code>
            </Button>
          </NavLink>
        </Spacer>
      </Container>
    </SHome>
  )
}
