import { Route, Routes } from 'react-router-dom'

import { CSSProvider, ResetStyle, RootStyle } from '@/core'

import { SApp } from './App.styled'
import { Theme } from './config'
import { NavProvider } from './context'
import { DocsView, HomeView } from './views'
import { PlaygroundView } from './views/playground/PlaygroundView'

const App = () => {
  return (
    <NavProvider>
      <CSSProvider theme={Theme}>
        <SApp>
          <ResetStyle />
          <RootStyle rootFontSizes={['14px', '16px']} />
          <Routes>
            <Route element={<HomeView />} path='/' />
            <Route element={<DocsView />} path='docs' />
            <Route element={<PlaygroundView />} path='playground' />
          </Routes>
        </SApp>
      </CSSProvider>
    </NavProvider>
  )
}

export default App
