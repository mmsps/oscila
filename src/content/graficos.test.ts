import { describe, expect, it } from 'vitest'
import { aneisDoGrafico, buscarGrafico, descreverGrafico, graficos } from './graficos'
import { textoDoSetor } from '../lib/graficos'
import { desenharCircular } from '../lib/desenhoCircular'

describe('definições dos gráficos', () => {
  it('tem os textos da tela', () => {
    for (const texto of [graficos.titulo, graficos.introducao, graficos.girar]) {
      expect(texto.trim()).not.toBe('')
    }
  })

  it.each(graficos.graficos.filter((g) => g.circular))('o gráfico circular "$id" tem desenho e textos', (g) => {
    expect(g.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    expect(g.titulo.trim()).not.toBe('')
    const svg = desenharCircular(g.circular!)
    expect(svg).toMatch(/^<svg [^>]*class="grafico"/)
    expect(descreverGrafico(g).trim()).not.toBe('')
    // O texto curvo usa ids próprios de cada gráfico, porque a lista mostra todos juntos.
    for (const id of svg.matchAll(/ id="([^"]+)"/g)) expect(id[1].startsWith(`${g.id}-`)).toBe(true)
  })

  it.each(graficos.graficos.filter((g) => !g.circular))('o gráfico "$id" é válido', (g) => {
    expect(g.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    expect(g.titulo.trim()).not.toBe('')
    // ou setores, ou anéis
    expect(!!g.setores !== !!g.aneis).toBe(true)
    for (const anel of aneisDoGrafico(g)) {
      expect(anel.setores.length).toBeGreaterThanOrEqual(2)
      if (anel.espessura !== undefined) expect(anel.espessura).toBeGreaterThan(0)
      for (const s of anel.setores) {
        expect(textoDoSetor(s).trim()).not.toBe('')
        if (typeof s !== 'string' && s.cor !== undefined) expect(s.cor).toMatch(/^#[0-9a-f]{6}$/i)
      }
    }
  })

  it('não repete identificadores', () => {
    const ids = graficos.graficos.map((g) => g.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('encontra um gráfico pelo identificador', () => {
    expect(buscarGrafico('sim-nao-talvez')?.setores).toEqual(['Sim', 'Talvez', 'Não'])
    expect(buscarGrafico('nao-existe')).toBeUndefined()
  })

  it('descreve todos os anéis para leitores de tela', () => {
    const aura = buscarGrafico('aura')!
    const descricao = descreverGrafico(aura)
    expect(descricao).toContain('0%')
    expect(descricao).toContain('Encolhida')
    expect(descricao.split('; ')).toHaveLength(aneisDoGrafico(aura).length)
  })
})
