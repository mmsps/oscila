import { describe, expect, it } from 'vitest'
import { treino } from './treino'

describe('conteúdo do treino', () => {
  it('tem todos os textos das etapas', () => {
    for (const texto of [
      treino.titulo,
      treino.preparo.titulo,
      treino.preparo.texto,
      treino.calibracao.sim.texto,
      treino.calibracao.nao.texto,
      treino.pratica.texto,
      treino.semPerguntas,
      treino.resultado.titulo,
    ]) {
      expect(texto.trim()).not.toBe('')
    }
  })

  it('cada pergunta tem texto e resposta sim ou não', () => {
    for (const pergunta of treino.perguntas) {
      expect(pergunta.texto.trim()).not.toBe('')
      expect(['sim', 'nao']).toContain(pergunta.resposta)
    }
  })
})
