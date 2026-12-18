import dados from './consagracao.json'
import type { Instrumento } from '../lib/instrumentos'
import type { Passo } from './tipos'

type Consagracao = {
  instrumento: Instrumento
  titulo: string
  passos: Passo[]
  conclusao: { titulo: string; texto: string }
}

export const consagracao = dados as Consagracao
