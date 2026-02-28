import { BrowserRouter, Route, Routes } from 'react-router'
import { useSelector } from 'react-redux'
import { themeSelector } from './rtk/themeReducer'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { darkTheme, lightTheme } from './mui/overrides'
import { ToastContainer } from 'react-toastify'
import { Layout } from './Layout'
import { Home } from './Home'
import Calendar from './Calendar'

declare module '@mui/material/Button' {
  interface ButtonPropsSizeOverrides {
    xsmall: true
  }
}
declare module '@mui/material/TextField' {
  interface TextFieldPropsSizeOverrides {
    xsmall: true
  }
}
declare module '@mui/system' {
  interface BreakpointOverrides {
    laptop: true
    tablet: true
    mobile: true
    desktop: true
    wide: true
    xs: false
    sm: false
    md: false
    lg: false
    xl: false
  }
}

function App() {
  const { mode } = useSelector(themeSelector)
  return (
    <ThemeProvider theme={mode === 'light' ? lightTheme : darkTheme}>
      <CssBaseline />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route index element={<Home />} />
            <Route path='/calc' element={<></>} />
            <Route path='/calendar' element={<Calendar />}>
              <Route path=':id' element={<Calendar />} />
            </Route>
            <Route path='/settings' element={<></>} />
          </Routes>
        </Layout>
        <ToastContainer position='top-center' autoClose={1000} theme={mode} />
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
