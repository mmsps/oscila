import dados from './graficos.json'

export type DefinicaoDeGrafico = {
  id: string // usado no endereço: letras minúsculas, números e hífens
  titulo: string
  descricao?: string
  setores: string[] // da esquerda para a direita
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
