import dados from './consagracao.json'
import dadosEn from './consagracao.en.json'
import dadosEs from './consagracao.es.json'
import { useIdioma, type Idioma } from '../lib/idioma'
import type { Instrumento } from '../lib/instrumentos'
import type { Passo } from './tipos'

type Consagracao = {
  instrumento: Instrumento
  titulo: string
  passos: Passo[]
  conclusao: { titulo: string; texto: string }
}

export const consagracoes: Record<Idioma, Consagracao> = {
  pt: dados as Consagracao,
  en: dadosEn as Consagracao,
  es: dadosEs as Consagracao,
}

export const consagracao = consagracoes.pt

export function useConsagracao() {
  return consagracoes[useIdioma().idioma]
}
