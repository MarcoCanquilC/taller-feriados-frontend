import { Alert, Button, Typography } from '@mui/material'
import FeriadosSection from './FeriadosSection.jsx'
import FeriadoDialog from './FeriadoDialog.jsx'
import FeriadosSkeleton from './FeriadosSkeleton.jsx'

function ImplementationView({
  proximos, pasados, cargando, degradado, mensaje, error, onRecargar,
  seleccionado, onVerDetalle, onCerrarDetalle,
}) {
  if (cargando) return <FeriadosSkeleton />

  return (
    <section aria-labelledby="implementation-title">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <Typography id="implementation-title" variant="h4" component="h1" gutterBottom>
            Feriados nacionales
          </Typography>
          <Typography color="text.secondary">Fechas, tipos de feriado y días restantes.</Typography>
        </div>
        <Button variant="contained" onClick={onRecargar}>
          Recargar datos
        </Button>
      </div>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {degradado && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          {mensaje || 'El proveedor de feriados no está disponible. Intenta recargar más tarde.'}
        </Alert>
      )}

      {!error && !degradado && proximos.length + pasados.length === 0 && (
        <Alert severity="info">No hay feriados disponibles para mostrar.</Alert>
      )}

      {proximos.length + pasados.length > 0 && (
        <>
          <FeriadosSection
            id="proximos-feriados"
            titulo="Próximos feriados"
            descripcion="Desde hoy, comenzando por la fecha más cercana."
            feriados={proximos}
            mensajeVacio="No hay próximos feriados en los datos disponibles."
            onVerDetalle={onVerDetalle}
          />
          <FeriadosSection
            id="feriados-pasados"
            titulo="Feriados pasados"
            descripcion="Comenzando por el más reciente."
            feriados={pasados}
            mensajeVacio="No hay feriados pasados en los datos disponibles."
            onVerDetalle={onVerDetalle}
          />
        </>
      )}

      <FeriadoDialog feriado={seleccionado} onCerrar={onCerrarDetalle} />
    </section>
  )
}

export default ImplementationView
