// Geometria dos gráficos de radiestesia: um semicírculo com um ou mais anéis, cada anel dividido em
// setores iguais, da esquerda para a direita, e um pequeno semicírculo no centro para posicionar o pêndulo.

export const LARGURA = 1000
export const ALTURA = 540
export const CX = 500
export const CY = 500
export const RAIO = 460
export const RAIO_CENTRO = 70

export type Setor = string | { texto: string; cor?: string }
export type Anel = { setores: Setor[]; espessura?: number }

export type Linha = { x1: number; y1: number; x2: number; y2: number }
export type Rotulo = {
  texto: string
  x: number
  y: number
  rotacao: number
  tamanho: number
  ancora: 'start' | 'middle' | 'end'
  claro: boolean // texto claro, para setores de cor escura
}
export type Fatia = { d: string; cor: string }

const arred = (n: number) => Math.round(n * 10) / 10

// Largura aproximada de um texto, em proporção ao tamanho da fonte.
// Tamanho de um texto em "letras latinas": as letras chinesas e japonesas ocupam um quadrado, quase o dobro.
const LARGA = /[\u2e80-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uffef]/
export const letras = (texto: string) => [...texto].reduce((n, c) => n + (LARGA.test(c) ? 1.7 : 1), 0)

export const larguraDoTexto = (texto: string, tamanho: number) => letras(texto) * tamanho * 0.6

export const textoDoSetor = (s: Setor) => (typeof s === 'string' ? s : s.texto)
const corDoSetor = (s: Setor) => (typeof s === 'string' ? undefined : s.cor)

function ponto(raio: number, angulo: number) {
  return { x: arred(CX + raio * Math.cos(angulo)), y: arred(CY - raio * Math.sin(angulo)) }
}

/** Verdadeiro quando a cor de fundo é escura o bastante para pedir texto claro. */
export function corEscura(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const linear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  const luminancia = 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
  return luminancia < 0.18
}

// Espessura padrão de um anel: anéis com textos mais longos ganham mais espaço.
function pesoDoAnel(anel: Anel) {
  if (anel.espessura) return anel.espessura
  const maisLongo = Math.max(...anel.setores.map((s) => letras(textoDoSetor(s))))
  return Math.min(3, Math.max(0.6, maisLongo / 6))
}

function fatia(r0: number, r1: number, a0: number, a1: number) {
  const p1 = ponto(r1, a0)
  const p2 = ponto(r1, a1)
  const p3 = ponto(r0, a1)
  const p4 = ponto(r0, a0)
  return `M${p1.x} ${p1.y} A${r1} ${r1} 0 0 1 ${p2.x} ${p2.y} L${p3.x} ${p3.y} A${r0} ${r0} 0 0 0 ${p4.x} ${p4.y} Z`
}

export function desenharGrafico(aneis: Anel[]): {
  fatias: Fatia[]
  divisorias: Linha[]
  limites: number[] // raios das linhas entre anéis
  rotulos: Rotulo[]
} {
  const pesos = aneis.map(pesoDoAnel)
  const total = pesos.reduce((a, b) => a + b, 0)
  const fatias: Fatia[] = []
  const divisorias: Linha[] = []
  const limites: number[] = []
  const rotulos: Rotulo[] = []

  let r1 = RAIO
  aneis.forEach((anel, k) => {
    const r0 = r1 - ((RAIO - RAIO_CENTRO) * pesos[k]) / total
    if (k > 0) limites.push(arred(r1))
    const n = anel.setores.length
    const passo = Math.PI / n
    const espessura = r1 - r0

    for (let i = 1; i < n; i++) {
      const angulo = Math.PI - i * passo
      const a = ponto(r0, angulo)
      const b = ponto(r1, angulo)
      divisorias.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y })
    }

    // Rótulos ao longo do arco quando cabem; senão, ao longo do raio, a partir da borda de fora.
    const textos = anel.setores.map(textoDoSetor)
    const maisLongo = Math.max(...textos.map(letras))
    const raioArco = r0 + espessura * (aneis.length === 1 ? 0.76 : 0.5)
    const arco = passo * raioArco
    const tamanhoMaximo = Math.min(64, arco * 0.45, espessura * 0.5)
    // Se o texto quase cabe no arco, diminuímos um pouco a letra em vez de girá-lo para o raio.
    const tamanhoArco = Math.min(tamanhoMaximo, (arco * 0.9) / (maisLongo * 0.6))
    const cabeNoArco = tamanhoArco >= Math.max(18, tamanhoMaximo * 0.5)

    const folga = Math.min(24, espessura * 0.08 + 4)
    const raioRadial = r1 - folga
    const tamanhoRadial = Math.min(
      48,
      passo * (r0 + espessura * 0.6) * 0.75,
      (espessura - 2 * folga) / (maisLongo * 0.6),
    )

    anel.setores.forEach((setor, i) => {
      const a0 = Math.PI - i * passo
      const a1 = Math.PI - (i + 1) * passo
      const cor = corDoSetor(setor)
      if (cor) fatias.push({ d: fatia(r0, r1, a0, a1), cor })
      const claro = cor ? corEscura(cor) : false

      const angulo = Math.PI - (i + 0.5) * passo
      const graus = (angulo * 180) / Math.PI
      const texto = textos[i]
      if (cabeNoArco) {
        const { x, y } = ponto(raioArco, angulo)
        rotulos.push({ texto, x, y, rotacao: arred(90 - graus), tamanho: arred(tamanhoArco), ancora: 'middle', claro })
        return
      }
      const { x, y } = ponto(raioRadial, angulo)
      // À direita o texto aponta para fora (termina na borda); à esquerda, é girado para não ficar de cabeça para baixo.
      const direita = graus <= 90
      rotulos.push({
        texto,
        x,
        y,
        rotacao: arred(direita ? -graus : 180 - graus),
        tamanho: arred(tamanhoRadial),
        ancora: direita ? 'end' : 'start',
        claro,
      })
    })
    r1 = r0
  })

  return { fatias, divisorias, limites, rotulos }
}
