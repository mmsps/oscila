import dados from './graficos.json'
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
}

type Graficos = {
  titulo: string
  introducao: string
  girar: string
  graficos: DefinicaoDeGrafico[]
}

export const graficos = dados as Graficos

export function buscarGrafico(id: string | undefined) {
  return graficos.graficos.find((g) => g.id === id)
}

export function aneisDoGrafico(g: DefinicaoDeGrafico): Anel[] {
  return g.aneis ?? [{ setores: g.setores ?? [] }]
}

export function descreverGrafico(g: DefinicaoDeGrafico) {
  return aneisDoGrafico(g)
    .map((anel) => anel.setores.map(textoDoSetor).join(', '))
    .join('; ')
}
