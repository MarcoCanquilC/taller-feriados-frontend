export async function obtenerFeriados(signal) {
  const response = await fetch('http://localhost:3000/api/feriados', {
    signal,
  })

  if (!response.ok) {
    throw new Error('No fue posible consultar el servidor. Intenta nuevamente.')
  }

  const respuesta = await response.json()

  if (
    !respuesta ||
    !Array.isArray(respuesta.datos) ||
    typeof respuesta.degradado !== 'boolean' ||
    typeof respuesta.mensaje !== 'string'
  ) {
    throw new Error('El servidor entregó una respuesta que no se pudo leer.')
  }

  return respuesta
}
