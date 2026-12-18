import { describe, expect, it } from 'vitest'
import { treino } from './treino'

describe('conteúdo do treino', () => {
  it('tem todos os textos das etapas', () => {
    const { calibracao, pratica, resultado } = treino
    for (const texto of [
      treino.titulo,
      treino.fonte,
      treino.preparo.titulo,
      calibracao.sim.texto,
      calibracao.nao.texto,
      calibracao.verificar.texto,
      calibracao.mudou,
      calibracao.convencao.texto,
      pratica.texto,
      pratica.pedidos.sim,
      pratica.pedidos.nao,
      resultado.titulo,
      resultado.todasCertas,
      resultado.algumasErradas,
    ]) {
      expect(texto.trim()).not.toBe('')
    }
    expect(treino.preparo.blocos.length).toBeGreaterThan(0)
  })

  it('pede um número par de respostas, para ter tantos sim quanto não', () => {
    expect(treino.pratica.quantidade).toBeGreaterThan(0)
    expect(treino.pratica.quantidade % 2).toBe(0)
  })

  it('dá o crédito do manual e a licença', () => {
    expect(treino.fonte).toContain('Pequeno Manual do Pêndulo')
    expect(treino.fonte).toContain('CC BY-SA 4.0')
  })
})
