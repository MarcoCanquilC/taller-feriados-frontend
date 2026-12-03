import { Button, Card, CardActions, CardContent, Chip, Typography } from '@mui/material'
import { describirDias, formatearFecha } from './feriado-format.js'

function FeriadoCard({ feriado, onVerDetalle }) {
  return (
    <Card
      component="article"
      variant="outlined"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 180ms ease, box-shadow 180ms ease',
        '@media (hover: hover)': {
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '0 10px 24px rgba(18, 63, 50, 0.15)',
          },
        },
        '@media (prefers-reduced-motion: reduce)': {
          transition: 'none',
          '&:hover': { transform: 'none' },
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="overline" color="primary" sx={{ fontSize: '0.875rem' }}>
          {describirDias(feriado.diasRestantes)}
        </Typography>

        <Typography variant="h6" component="h3" gutterBottom>
          {feriado.nombre}
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 2 }}>
          {formatearFecha(feriado.fecha)}
        </Typography>

        <div className="d-flex flex-wrap gap-2">
          <Chip label={feriado.tipo} variant="outlined" />
          {feriado.irrenunciable && <Chip label="Irrenunciable" color="error" />}
        </div>
      </CardContent>

      <CardActions sx={{ justifyContent: 'flex-end', px: 2, pb: 2 }}>
        <Button onClick={() => onVerDetalle(feriado)} aria-label={`Ver detalle de ${feriado.nombre}`}>
          Ver detalle
        </Button>
      </CardActions>
    </Card>
  )
}

export default FeriadoCard
