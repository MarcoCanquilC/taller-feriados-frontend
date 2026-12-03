import dayjs from 'dayjs'
import 'dayjs/locale/es.js'

export function formatearFecha(fecha) {
  return dayjs(fecha).locale('es').format('dddd D [de] MMMM [de] YYYY')
}

export function describirDias(dias) {
  if (dias === 0) return 'Es hoy'
  if (dias === 1) return 'Falta 1 día'
  if (dias > 1) return `Faltan ${dias} días`
  if (dias === -1) return 'Fue hace 1 día'
  return `Fue hace ${Math.abs(dias)} días`
}
