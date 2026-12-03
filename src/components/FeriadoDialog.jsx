import { Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material'
import { describirDias, formatearFecha } from './feriado-format.js'

function FeriadoDialog({ feriado, onCerrar }) {
  return (
    <Dialog open={Boolean(feriado)} onClose={onCerrar} fullWidth maxWidth="sm" aria-labelledby="feriado-dialog-title">
      {feriado && (
        <>
          <DialogTitle id="feriado-dialog-title">{feriado.nombre}</DialogTitle>

          <DialogContent dividers>
            <Typography sx={{ mb: 2 }}>{formatearFecha(feriado.fecha)}</Typography>
            <Typography sx={{ mb: 2 }}>{describirDias(feriado.diasRestantes)}</Typography>

            <div className="d-flex flex-wrap gap-2">
              <Chip label={feriado.tipo} variant="outlined" />
              <Chip
                label={feriado.irrenunciable ? 'Irrenunciable' : 'No irrenunciable'}
                color={feriado.irrenunciable ? 'error' : 'default'}
              />
            </div>

            <Typography color="text.secondary" sx={{ mt: 3 }}>
              Fecha original: {feriado.fecha}. Información entregada por Boostr.
            </Typography>
          </DialogContent>

          <DialogActions>
            <Button onClick={onCerrar}>Cerrar</Button>
          </DialogActions>
        </>
      )}
    </Dialog>
  )
}

export default FeriadoDialog
