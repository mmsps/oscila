import dados from './treino.json'
import dadosEn from './treino.en.json'
import dadosEs from './treino.es.json'
import { useIdioma, type Idioma } from '../lib/idioma'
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

export const treinos: Record<Idioma, Treino> = {
  pt: dados as Treino,
  en: dadosEn as Treino,
  es: dadosEs as Treino,
}

export const treino = treinos.pt

export function useTreino() {
  return treinos[useIdioma().idioma]
}
