import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material'
import { NavLink } from 'react-router-dom'
import banderaChile from '../assets/bandera-chile.svg'

function NavigationBar() {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{ bgcolor: 'background.paper', color: 'primary.main', borderBottom: '1px solid #dce6df' }}
    >
      <div className="container">
        <Toolbar disableGutters sx={{ flexWrap: 'wrap', gap: 2, py: 1.5 }}>
          <Typography
            variant="h6"
            component={NavLink}
            to="/"
            sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 1.5, color: 'inherit', textDecoration: 'none', fontWeight: 700 }}
          >
            Feriados de Chile
            <img src={banderaChile} alt="" width="33" height="22" style={{ borderRadius: 3, flexShrink: 0 }} />
          </Typography>

        <Box
          component="nav"
          aria-label="Navegación principal"
          sx={{
            display: 'flex',
            gap: 1,
            '& .MuiButton-root': { px: 2, borderRadius: '8px' },
            '& .active': { bgcolor: 'secondary.main' },
            '& .Mui-focusVisible': { outline: '2px solid currentColor', outlineOffset: 2 },
          }}
        >
          <Button
            component={NavLink}
            to="/"
            end
            color="inherit"
          >
            Inicio
          </Button>

          <Button
            component={NavLink}
            to="/implementacion"
            color="inherit"
          >
            Feriados
          </Button>
        </Box>
        </Toolbar>
      </div>
    </AppBar>
  )
}

export default NavigationBar
