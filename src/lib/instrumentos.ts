// Instrumentos de radiestesia. Hoje só o pêndulo; as varinhas virão depois.
export type Instrumento = 'pendulo'

export const nomesDosInstrumentos: Record<Instrumento, string> = {
  pendulo: 'pêndulo',
}

// Movimentos que cada instrumento pode fazer. As varinhas terão os seus.
export type Movimento = 'vertical' | 'horizontal' | 'horario' | 'antihorario'

export const nomesDosMovimentos: Record<Movimento, string> = {
  vertical: 'Vertical',
  horizontal: 'Horizontal',
  horario: 'Giro horário',
  antihorario: 'Giro anti-horário',
}

export const movimentosDoInstrumento: Record<Instrumento, Movimento[]> = {
  pendulo: ['vertical', 'horizontal', 'horario', 'antihorario'],
}
