import { Alert, Card, Chip, Typography } from '@mui/material'
import FeriadoCard from './FeriadoCard.jsx'

function FeriadosSection({ id, titulo, descripcion, feriados, mensajeVacio, onVerDetalle }) {
  return (
    <Card
      component="section"
      aria-labelledby={id}
      variant="outlined"
      sx={{ mb: 4, p: { xs: 2, md: 3 }, bgcolor: 'background.paper' }}
    >
      <div className="d-flex align-items-center flex-wrap gap-2 mb-2">
        <Typography id={id} variant="h5" component="h2">{titulo}</Typography>
        <Chip label={`${feriados.length} feriados`} size="small" variant="outlined" />
      </div>
      <Typography color="text.secondary" sx={{ mb: 3 }}>{descripcion}</Typography>
      {feriados.length === 0 ? (
        <Alert severity="info">{mensajeVacio}</Alert>
      ) : (
        <div className="row g-4">
          {feriados.map((feriado) => (
            <div className="col-12 col-md-6 col-xl-3" key={`${feriado.fecha}-${feriado.nombre}`}>
              <FeriadoCard feriado={feriado} onVerDetalle={onVerDetalle} />
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}

export default FeriadosSection
