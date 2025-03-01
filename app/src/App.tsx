import { Routes, Route } from 'react-router-dom'
import { ResetStyle, RootStyle, CSSProvider } from '@/core'
import { NavProvider } from './context'
import { DocsView, HomeView } from './views'
import { SApp } from './App.styled'
import { Wrapper } from './components'
import { Theme, Components } from './config'

const App = () => {
  return (
    <NavProvider>
      <CSSProvider theme={Theme} comps={Components}>
        <SApp>
          <ResetStyle />
          <RootStyle />
          <Wrapper>
            <Routes>
              <Route path="/" element={<HomeView />} />
              <Route path="docs" element={<DocsView />} />
            </Routes>
          </Wrapper>
        </SApp>
      </CSSProvider>
    </NavProvider>
  )
}

export default App
