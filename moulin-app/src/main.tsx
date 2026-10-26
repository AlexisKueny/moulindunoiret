import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material'
import 'antd/dist/reset.css'
import './index.css'
import Home from './pages/Home.tsx'
import App from './App.tsx'
import { blueGrey, grey } from '@mui/material/colors'
import Work from './pages/Work.tsx'
import History from './pages/History.tsx'
import Project from './pages/Project.tsx'
import Newsletter from './pages/Newsletter.tsx'

const theme = createTheme({
  palette: {
    primary: blueGrey,
    secondary: grey,
    text: {
      secondary: "white"
    }
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CssBaseline >
      <ThemeProvider theme={theme}>
        <BrowserRouter>
          <Routes>
            <Route element={<App />} >
              <Route index element={<Home />} />
              <Route path="historique" element={<History />} />
              <Route path="projet" element={<Project />} />
              <Route path="travaux" element={<Work />} />
              <Route path="newsletter" element={<Newsletter />} />
              <Route path="*" element={<Home />} />
            </Route>
          </Routes>

        </BrowserRouter>
      </ThemeProvider>
    </CssBaseline>
  </StrictMode>
)
