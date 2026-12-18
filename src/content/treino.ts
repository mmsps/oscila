import dados from './treino.json'
import type { Instrumento } from '../lib/instrumentos'
import type { Resposta } from '../lib/treino'
import type { Bloco } from './tipos'

type Texto = { titulo: string; texto: string }

export type Treino = {
  instrumento: Instrumento
  titulo: string
  fonte: string
  preparo: { titulo: string; blocos: Bloco[] }
  calibracao: { sim: Texto; nao: Texto; verificar: Texto; mudou: string; convencao: Texto }
  pratica: { texto: string; pedidos: Record<Resposta, string>; quantidade: number }
  resultado: { titulo: string; todasCertas: string; algumasErradas: string }
}

export const treino = dados as Treino
