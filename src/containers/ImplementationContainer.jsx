import { useContext, useState } from 'react'
import { DataContext } from '../context/DataContext.js'
import ImplementationView from '../components/ImplementationView.jsx'

function ImplementationContainer() {
  const { datos, cargando, degradado, mensaje, error, recargar } = useContext(DataContext)
  const [seleccionado, setSeleccionado] = useState(null)
  const feriados = [...datos].sort((a, b) => a.fecha.localeCompare(b.fecha))
  const proximos = feriados.filter((feriado) => feriado.diasRestantes >= 0)
  const pasados = feriados.filter((feriado) => feriado.diasRestantes < 0).reverse()

  return (
    <ImplementationView
      proximos={proximos}
      pasados={pasados}
      cargando={cargando}
      degradado={degradado}
      mensaje={mensaje}
      error={error}
      onRecargar={recargar}
      seleccionado={seleccionado}
      onVerDetalle={setSeleccionado}
      onCerrarDetalle={() => setSeleccionado(null)}
    />
  )
}

export default ImplementationContainer
