import { describe, expect, it } from 'vitest'
import { lerTraducoes, textosDe } from '../lib/traducao'
import { nomesDosMovimentos } from '../lib/instrumentos'
import consagracao from './consagracao.json'
import treino from './treino.json'
import graficos from './graficos.json'
import circulares from './graficos-circulares.json'
import tsv from './traducoes.tsv?raw'

const codigos = import.meta.glob<string>(['../**/*.{ts,tsx}', '!../**/*.test.*'], {
  query: '?raw',
  import: 'default',
  eager: true,
})

// Textos escritos no código com t('...'), inclusive os que vêm numa escolha (cond ? '...' : '...').
function textosDoCodigo() {
  const saida: string[] = []
  for (const codigo of Object.values(codigos)) {
    for (const m of codigo.matchAll(/\bt\(\s*(?:\w+\s*\?\s*)?'((?:[^'\\]|\\.)*)'(?:\s*:\s*'((?:[^'\\]|\\.)*)')?/g))
      saida.push(...[m[1], m[2]].filter((s): s is string => s !== undefined))
    for (const m of codigo.matchAll(/rotulo: '([^']+)'/g)) saida.push(m[1])
  }
  return saida
}

// Números e unidades (como "20 Hz" ou "50%") ficam iguais em todas as línguas.
const soNumeros = (s: string) => /^[<>\d\s.,%+\-–·]*(cm|Hz|km|m)?\s*\+?$/.test(s)

const textos = [
  ...new Set([
    ...textosDoCodigo(),
    ...Object.values(nomesDosMovimentos),
    'Passo',
    'Pedido',
    'sim',
    'não',
    ...textosDe(consagracao),
    ...textosDe(treino),
    ...textosDe(graficos),
    ...textosDe(circulares),
  ]),
].filter((s) => !soNumeros(s))

const marcas = (s: string) => [...s.matchAll(/\{\w+\}/g)].map((m) => m[0]).sort()

describe.each(['en', 'es', 'zh', 'ja'])('traduções em %s', (idioma) => {
  const dicionario = lerTraducoes(tsv, idioma)

  it('traduz todos os textos do app', () => {
    expect(textos.filter((s) => !dicionario[s])).toEqual([])
  })

  it('mantém as marcas {nome} de cada texto', () => {
    for (const [original, traducao] of Object.entries(dicionario)) expect(marcas(traducao)).toEqual(marcas(original))
  })
})

describe('arquivo de traduções', () => {
  it('acha os textos escritos no código', () => {
    expect(textosDoCodigo()).toEqual(expect.arrayContaining(['Ver inteiro', 'Início', 'Você marcou {movimento} para o não.']))
  })

  it('tem cinco colunas em cada linha', () => {
    const linhas = tsv.split('\n').filter((l: string) => l.trim() && !l.startsWith('#'))
    expect(linhas[0]).toBe('pt\ten\tes\tzh\tja')
    for (const linha of linhas) expect(linha.split('\t')).toHaveLength(5)
  })

  it('não repete textos', () => {
    const chaves = tsv.split('\n').filter((l: string) => l.trim() && !l.startsWith('#')).map((l: string) => l.split('\t')[0])
    expect(new Set(chaves).size).toBe(chaves.length)
  })
})
