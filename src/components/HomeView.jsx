import { Avatar, Button, Card, CardContent, Chip, Divider, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import CuecaIllustration from './CuecaIllustration.jsx'

function HomeView({ integrante }) {
  return (
    <section aria-labelledby="home-title">
      <div className="row g-4 align-items-stretch">
        <div className="col-12 col-lg-8">
          <Card className="home-intro" elevation={0}>
            <Typography id="home-title" variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700, fontSize: '2rem', mt: 1 }}>
              Tu calendario de feriados en un solo lugar
            </Typography>
            <Typography sx={{ mb: 3, maxWidth: '52ch', color: '#e0f0e7', lineHeight: 1.8 }}>
              Bienvenido a Feriados de Chile. Consulta las fechas del calendario
              nacional, identifica los feriados irrenunciables y descubre cuántos
              días faltan para organizar tu próximo descanso o celebración.
            </Typography>
            <Button component={Link} to="/implementacion" variant="contained" color="secondary" size="large" disableElevation>
              Ver feriados
            </Button>
            <CuecaIllustration />
          </Card>
        </div>

        <div className="col-12 col-lg-4">
          <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" component="h2" gutterBottom>Integrante del proyecto</Typography>
              <div className="d-flex align-items-start gap-3 mt-3">
                <Avatar sx={{ bgcolor: 'secondary.main', color: 'primary.main', width: 64, height: 64, flexShrink: 0, fontWeight: 700 }}>MC</Avatar>
                <div style={{ minWidth: 0 }}>
                  <Typography component="p" sx={{ fontWeight: 600, mb: 1 }}>
                    {integrante.nombre}
                  </Typography>
                  <Typography component="a" href={`mailto:${integrante.correo}`} color="primary" sx={{ display: 'block', mb: 1, overflowWrap: 'anywhere', textUnderlineOffset: '4px' }}>
                    {integrante.correo}
                  </Typography>
                  <Typography color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>
                    Rol USM: {integrante.rol}
                  </Typography>
                </div>
              </div>
              <Divider sx={{ my: 3 }} />
              <Typography variant="h6" component="h2" gutterBottom>Cómo funciona el proyecto</Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
                Los feriados se obtienen de la API pública de Boostr (api.boostr.cl).
                El frontend consulta exclusivamente nuestro BFF en NestJS, que adapta
                los datos y calcula los días restantes para mostrarlos en esta aplicación.
                Si el proveedor falla, entrega una respuesta alternativa que la aplicación
                comunica mediante una alerta.
              </Typography>
              <div className="d-flex flex-wrap gap-2 mt-3">
                <Chip label="React 19 + MUI" variant="outlined" />
                <Chip label="BFF NestJS" variant="outlined" />
                <Chip label="API Boostr" variant="outlined" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default HomeView
