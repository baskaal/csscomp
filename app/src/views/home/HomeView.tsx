import { NavLink } from 'react-router-dom'
import { Logo, Container, Spacer, Button, Code } from '../../components'
import { SHome } from './Home.styled'

export const HomeView = () => (
  <SHome>
    <Container css={{ ai: 'center', maw: 'auto', px: 2 }}>
      <Spacer gutter={10} css={{ ai: 'center' }}>
        <Logo />
        <p><strong>another CSS-in-JS framework</strong></p>
        <NavLink to="/docs">
          <Button>
            <Code inline css={{ fs: '.8em' }}>{"<Docs css={{ bg: 'grey.90', p: 4 }} />"}</Code>
          </Button>
        </NavLink>
      </Spacer>
    </Container>
  </SHome>
)
