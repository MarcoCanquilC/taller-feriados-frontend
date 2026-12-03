import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import CssBaseline from '@mui/material/CssBaseline'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import DataProvider from './context/DataProvider.jsx'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import '@fontsource/montserrat/600.css'
import '@fontsource/montserrat/700.css'
import 'bootstrap/dist/css/bootstrap-grid.min.css'
import 'bootstrap/dist/css/bootstrap-utilities.min.css'
import './index.css'
import App from './App.jsx'

const theme = createTheme({
  palette: {
    primary: { main: '#17624a' },
    secondary: { main: '#d5eee3', contrastText: '#123f32' },
    background: { default: '#f4f7f5' },
    text: { primary: '#18352b', secondary: '#52655d' },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
    h1: { fontFamily: 'Montserrat, sans-serif', fontWeight: 700 },
    h2: { fontFamily: 'Montserrat, sans-serif', fontWeight: 700 },
    h3: { fontFamily: 'Montserrat, sans-serif', fontWeight: 700 },
    h4: { fontFamily: 'Montserrat, sans-serif', fontWeight: 600 },
    h5: { fontFamily: 'Montserrat, sans-serif', fontWeight: 600 },
    h6: { fontFamily: 'Montserrat, sans-serif', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCard: {
      styleOverrides: { root: { borderColor: '#dce6df' } },
    },
    MuiChip: {
      styleOverrides: { root: { fontSize: '0.875rem' } },
    },
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <DataProvider>
          <App />
        </DataProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
