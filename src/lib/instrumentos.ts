// Instrumentos de radiestesia. Hoje só o pêndulo; as varinhas virão depois.
export type Instrumento = 'pendulo'

export const nomesDosInstrumentos: Record<Instrumento, string> = {
  pendulo: 'pêndulo',
}

// A "língua" do instrumento: os movimentos que ele pode fazer.
// 'nenhum' serve para marcar, na prática, que o instrumento não se moveu; não entra na calibração.
export type Movimento =
  | 'vertical'
  | 'horizontal'
  | 'diagonal-direita'
  | 'diagonal-esquerda'
  | 'horario'
  | 'antihorario'
  | 'infinito'
  | 'nenhum'

// Os nomes dos movimentos, em cada idioma, ficam em src/content/interface.ts.

// Movimentos que podem ser escolhidos como convenção de sim e não, por instrumento.
export const movimentosDoInstrumento: Record<Instrumento, Movimento[]> = {
  pendulo: ['vertical', 'horizontal', 'diagonal-direita', 'diagonal-esquerda', 'horario', 'antihorario', 'infinito'],
}
