import dados from './treino.json'
import type { Instrumento } from '../lib/instrumentos'
import type { Pergunta } from '../lib/treino'

type Texto = { titulo: string; texto: string }

export type Treino = {
  instrumento: Instrumento
  titulo: string
  preparo: Texto
  calibracao: { sim: Texto; nao: Texto }
  pratica: { texto: string }
  semPerguntas: string
  resultado: { titulo: string }
  perguntas: Pergunta[]
}

export const treino = dados as Treino
