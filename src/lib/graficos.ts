// Geometria dos gráficos de radiestesia: um semicírculo dividido em setores iguais,
// da esquerda para a direita, com um pequeno semicírculo no centro para posicionar o pêndulo.

export const LARGURA = 1000
export const ALTURA = 540
export const CX = 500
export const CY = 500
export const RAIO = 460
export const RAIO_CENTRO = 70

export type Linha = { x1: number; y1: number; x2: number; y2: number }
export type Rotulo = {
  texto: string
  x: number
  y: number
  rotacao: number
  tamanho: number
  ancora: 'start' | 'middle' | 'end'
}

const arred = (n: number) => Math.round(n * 10) / 10

// Largura aproximada de um texto, em proporção ao tamanho da fonte.
const larguraDoTexto = (texto: string, tamanho: number) => texto.length * tamanho * 0.6

function ponto(raio: number, angulo: number) {
  return { x: arred(CX + raio * Math.cos(angulo)), y: arred(CY - raio * Math.sin(angulo)) }
}

export function desenharGrafico(setores: string[]): { divisorias: Linha[]; rotulos: Rotulo[] } {
  const n = setores.length
  const passo = Math.PI / n

  const divisorias = Array.from({ length: n - 1 }, (_, i) => {
    const angulo = Math.PI - (i + 1) * passo
    const a = ponto(RAIO_CENTRO, angulo)
    const b = ponto(RAIO, angulo)
    return { x1: a.x, y1: a.y, x2: b.x, y2: b.y }
  })

  // Rótulos ao longo do arco quando cabem; senão, ao longo do raio, como nas pranchas com muitos setores.
  const maisLongo = Math.max(...setores.map((s) => s.length))
  const raioArco = RAIO * 0.8
  const arco = passo * raioArco
  const tamanhoArco = Math.min(64, arco * 0.45)
  const cabeNoArco = maisLongo * tamanhoArco * 0.6 <= arco * 0.9

  // No modo radial, o texto começa junto à borda de fora e avança para o centro.
  const raioRadial = RAIO - 24
  const espacoRadial = (RAIO - RAIO_CENTRO) * 0.85
  const tamanhoRadial = Math.min(48, passo * RAIO * 0.75 * 0.7, espacoRadial / (maisLongo * 0.6))

  const rotulos = setores.map((texto, i) => {
    const angulo = Math.PI - (i + 0.5) * passo
    const graus = (angulo * 180) / Math.PI
    if (cabeNoArco) {
      const { x, y } = ponto(raioArco, angulo)
      return { texto, x, y, rotacao: arred(90 - graus), tamanho: arred(tamanhoArco), ancora: 'middle' as const }
    }
    const { x, y } = ponto(raioRadial, angulo)
    // À direita o texto aponta para fora (termina na borda); à esquerda, é girado para não ficar de cabeça para baixo.
    const direita = graus <= 90
    return {
      texto,
      x,
      y,
      rotacao: arred(direita ? -graus : 180 - graus),
      tamanho: arred(tamanhoRadial),
      ancora: direita ? ('end' as const) : ('start' as const),
    }
  })

  return { divisorias, rotulos }
}

export { larguraDoTexto }
