import { describe, expect, it } from 'vitest'
import { consagracoes } from './consagracao'
import { treinos } from './treino'
import { dicionarios, graficosPorIdioma } from './graficos'
import { interfaces } from './interface'
import dados from './graficos.json'
import circulares from './graficos-circulares.json'
import type { Idioma } from '../lib/idioma'

const traduzidos: Idioma[] = ['en', 'es']

// Todos os textos dos gráficos que têm letras (números e medidas ficam iguais).
function textosDosGraficos() {
  const textos = new Set<string>()
  const juntar = (valor: unknown, chaves: string[]): void => {
    if (typeof valor === 'string') textos.add(valor)
    else if (Array.isArray(valor)) valor.forEach((v) => juntar(v, chaves))
    else if (valor && typeof valor === 'object')
      for (const [chave, v] of Object.entries(valor))
        if (typeof v !== 'string' || chaves.includes(chave)) juntar(v, chaves)
  }
  juntar(dados, ['titulo', 'introducao', 'girar', 'descricao', 'fonte', 'texto'])
  juntar(circulares, ['titulo', 'descricao', 'fonte', 't'])
  return [...textos].filter((t) => /[A-Za-zÀ-ÿ]/.test(t) && !/^[\d\s+-]+(cm|Hz|km)\s*\+?$/.test(t))
}

// Mesma forma (chaves e tamanhos de listas), sem olhar o texto.
function forma(valor: unknown): unknown {
  if (Array.isArray(valor)) return valor.map(forma)
  if (valor && typeof valor === 'object')
    return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, k === 'instrumento' || k === 'tipo' || k === 'quantidade' ? v : forma(v)]))
  return typeof valor
}

describe.each(traduzidos)('tradução para %s', (idioma) => {
  it('traduz todos os textos dos gráficos', () => {
    const faltando = textosDosGraficos().filter((t) => !dicionarios[idioma][t]?.trim())
    expect(faltando).toEqual([])
  })

  it('mantém as quebras de linha dos rótulos quebrados à mão', () => {
    for (const [original, traducao] of Object.entries(dicionarios[idioma])) {
      if (original.includes('\n')) expect(traducao, original).toContain('\n')
    }
  })

  it('tem a consagração com os mesmos passos', () => {
    expect(forma(consagracoes[idioma])).toEqual(forma(consagracoes.pt))
  })

  it('tem o treino com as mesmas etapas', () => {
    expect(forma(treinos[idioma])).toEqual(forma(treinos.pt))
    expect(treinos[idioma].fonte).toContain('CC BY-SA 4.0')
  })

  it('tem os mesmos gráficos, com desenho próprio para cada gráfico circular', () => {
    const ids = (i: Idioma) => graficosPorIdioma[i].graficos.map((g) => g.id)
    expect(ids(idioma)).toEqual(ids('pt'))
    for (const g of graficosPorIdioma[idioma].graficos.filter((g) => g.textos)) {
      expect(g.svg, g.id).toMatch(/^<svg [^>]*class="grafico"/)
      expect(g.svg).not.toBe(graficosPorIdioma.pt.graficos.find((p) => p.id === g.id)!.svg)
    }
  })

  it('desenha os gráficos circulares sem texto em português', () => {
    const svg = graficosPorIdioma[idioma].graficos.find((g) => g.id === 'valores')!.svg!
    expect(svg).not.toContain('PODE TER TROCA DE ENERGIA?')
    expect(svg).toContain(dicionarios[idioma]['PODE TER TROCA DE ENERGIA?'])
  })

  it('tem todos os textos da interface', () => {
    expect(Object.keys(interfaces[idioma]).sort()).toEqual(Object.keys(interfaces.pt).sort())
    expect(Object.keys(interfaces[idioma].movimentos).sort()).toEqual(Object.keys(interfaces.pt.movimentos).sort())
  })
})
