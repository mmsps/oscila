import { describe, expect, it } from 'vitest'
import { consagracao } from './consagracao'

describe('roteiro da consagração', () => {
  it('tem passos com título e conteúdo', () => {
    expect(consagracao.passos.length).toBeGreaterThan(0)
    for (const passo of consagracao.passos) {
      expect(passo.titulo.trim()).not.toBe('')
      expect(passo.blocos.length).toBeGreaterThan(0)
    }
  })

  it('segue a ordem do ritual dos quatro elementos', () => {
    const titulos = consagracao.passos.map((p) => p.titulo)
    const elementos = ['Terra', 'Ar', 'Fogo', 'Água'].map((e) => titulos.indexOf(e))
    expect(elementos.every((i) => i >= 0)).toBe(true)
    expect([...elementos].sort((a, b) => a - b)).toEqual(elementos)
  })

  it('traz a frase de consagração completa', () => {
    const citacoes = consagracao.passos
      .flatMap((p) => p.blocos)
      .filter((b) => b.tipo === 'citacao')
    expect(citacoes).toHaveLength(1)
    expect(citacoes[0].texto).toMatch(/^Eu consagro este pêndulo .* Assim é\.$/)
  })
})
