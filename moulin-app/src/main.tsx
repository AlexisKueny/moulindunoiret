import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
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
import News from './pages/News.tsx'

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
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route element={<App />} >
              <Route index element={<Navigate to="Accueil" replace />} />
              <Route path="historique" element={<History />} />
              <Route path="projet" element={<Project />} />
              <Route path="travaux" element={<Work />} />
              <Route path="actualités" element={<News />} />
              <Route path="Accueil" element={<Home />} />
              <Route path="*" element={<Home />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </CssBaseline>
  </StrictMode>
)
