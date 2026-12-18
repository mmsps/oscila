import { describe, expect, it } from 'vitest'
import { buscarGrafico, graficos } from './graficos'

describe('definições dos gráficos', () => {
  it('tem os textos da tela', () => {
    for (const texto of [graficos.titulo, graficos.introducao, graficos.girar]) {
      expect(texto.trim()).not.toBe('')
    }
  })

  it.each(graficos.graficos)('o gráfico "$id" é válido', (g) => {
    expect(g.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    expect(g.titulo.trim()).not.toBe('')
    expect(g.setores.length).toBeGreaterThanOrEqual(2)
    for (const s of g.setores) expect(s.trim()).not.toBe('')
  })

  it('não repete identificadores', () => {
    const ids = graficos.graficos.map((g) => g.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('encontra um gráfico pelo identificador', () => {
    expect(buscarGrafico('sim-nao-talvez')?.setores).toEqual(['Sim', 'Talvez', 'Não'])
    expect(buscarGrafico('nao-existe')).toBeUndefined()
  })
})
