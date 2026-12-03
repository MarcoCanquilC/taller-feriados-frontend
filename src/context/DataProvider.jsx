import { useEffect, useState } from 'react'
import { DataContext } from './DataContext.js'
import { obtenerFeriados } from '../services/bffClient.js'

function DataProvider({ children }) {
  const [datos, setDatos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [degradado, setDegradado] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const inicio = Date.now()
    let temporizador

    obtenerFeriados(controller.signal)
      .then((respuesta) => {
        if (controller.signal.aborted) return

        setDatos(respuesta.datos)
        setDegradado(respuesta.degradado)
        setMensaje(respuesta.mensaje)
      })
      .catch(() => {
        if (controller.signal.aborted) return

        setDatos([])
        setDegradado(false)
        setError('No fue posible cargar los feriados. Comprueba que el backend esté iniciado y vuelve a intentar.')
      })
      .finally(() => {
        if (controller.signal.aborted) return

        const esperaRestante = Math.max(0, 1500 - (Date.now() - inicio))
        temporizador = setTimeout(() => setCargando(false), esperaRestante)
      })

    return () => {
      controller.abort()
      clearTimeout(temporizador)
    }
  }, [intento])

  function recargar() {
    setCargando(true)
    setDegradado(false)
    setMensaje('')
    setError('')
    setIntento((anterior) => anterior + 1)
  }

  return (
    <DataContext.Provider value={{ datos, cargando, degradado, mensaje, error, recargar }}>
      {children}
    </DataContext.Provider>
  )
}

export default DataProvider
