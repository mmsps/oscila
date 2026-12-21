import dados from './graficos.json'
import circulares from './graficos-circulares.json'
import { textoDoSetor, type Anel, type Setor } from '../lib/graficos'

// Um gráfico tem "setores" (um anel só) ou "aneis" (vários, de fora para dentro).
// Cada setor é um texto ou { "texto": "...", "cor": "#rrggbb" }.
export type DefinicaoDeGrafico = {
  id: string // usado no endereço: letras minúsculas, números e hífens
  titulo: string
  descricao?: string
  fonte?: string
  setores?: Setor[] // da esquerda para a direita
  aneis?: Anel[]
  // Gráficos circulares: o desenho pronto, gerado por scripts/desenhar-graficos.mjs, e os textos de cada anel.
  svg?: string
  textos?: string[][]
}

type GraficoCircular = {
  id: string
  titulo: string
  descricao?: string
  fonte?: string
  aneis: { setores?: { t?: string }[] }[]
}

const desenhos = import.meta.glob<string>('./graficos-circulares/*.svg', { query: '?raw', import: 'default', eager: true })

const graficosCirculares: DefinicaoDeGrafico[] = (circulares as GraficoCircular[]).map((c) => ({
  id: c.id,
  titulo: c.titulo,
  descricao: c.descricao,
  fonte: c.fonte,
  svg: desenhos[`./graficos-circulares/${c.id}.svg`]?.replace(/^<\?xml[^>]*>\s*/, ''),
  textos: c.aneis.map((a) => (a.setores ?? []).flatMap((s) => (s.t ? [s.t.replace(/\n/g, ' ')] : []))).filter((t) => t.length),
}))

type Graficos = {
  titulo: string
  introducao: string
  girar: string
  graficos: DefinicaoDeGrafico[]
}

export const graficos: Graficos = {
  ...(dados as Graficos),
  graficos: [...(dados as Graficos).graficos, ...graficosCirculares],
}

export function buscarGrafico(id: string | undefined) {
  return graficos.graficos.find((g) => g.id === id)
}

export function aneisDoGrafico(g: DefinicaoDeGrafico): Anel[] {
  return g.aneis ?? [{ setores: g.setores ?? [] }]
}

export function descreverGrafico(g: DefinicaoDeGrafico) {
  if (g.textos) return g.textos.map((t) => t.join(', ')).join('; ')
  return aneisDoGrafico(g)
    .map((anel) => anel.setores.map(textoDoSetor).join(', '))
    .join('; ')
}
