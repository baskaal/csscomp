import { Routes, Route } from 'react-router-dom'
import { ResetStyle, RootStyle, CSSProvider } from '@/core'
import { NavProvider } from './context'
import { DocsView, HomeView } from './views'
import { SApp } from './App.styled'
import { Theme } from './config'

const App = () => {
  return (
    <NavProvider>
      <CSSProvider theme={Theme}>
        <SApp>
          <ResetStyle />
          <RootStyle rootFontSizes={['12px', '14px', '16px']} />
          <Routes>
            <Route path="/" element={<HomeView />} />
            <Route path="docs" element={<DocsView />} />
          </Routes>
        </SApp>
      </CSSProvider>
    </NavProvider>
  )
}

export default App
