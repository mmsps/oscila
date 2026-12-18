import { describe, expect, it } from 'vitest'
import { ALTURA, CX, LARGURA, RAIO, desenharGrafico, larguraDoTexto } from './graficos'

describe('desenho do gráfico', () => {
  it('divide o semicírculo em setores iguais, da esquerda para a direita', () => {
    const { divisorias, rotulos } = desenharGrafico(['Sim', 'Talvez', 'Não'])
    expect(divisorias).toHaveLength(2)
    expect(rotulos.map((r) => r.texto)).toEqual(['Sim', 'Talvez', 'Não'])
    expect(rotulos[0].x).toBeLessThan(rotulos[1].x)
    expect(rotulos[1].x).toBeLessThan(rotulos[2].x)
    // o setor do meio fica no topo, sem rotação
    expect(rotulos[1].x).toBeCloseTo(CX, 0)
    expect(rotulos[1].rotacao).toBeCloseTo(0, 5)
    // os setores das pontas são simétricos
    expect(rotulos[0].rotacao).toBeCloseTo(-rotulos[2].rotacao, 5)
  })

  it('escreve os números de 0 a 100 ao longo do arco', () => {
    const setores = Array.from({ length: 11 }, (_, i) => String(i * 10))
    const { divisorias, rotulos } = desenharGrafico(setores)
    expect(divisorias).toHaveLength(10)
    expect(rotulos[5].rotacao).toBeCloseTo(0, 5)
  })

  it('usa rótulos ao longo do raio quando os textos não cabem no arco', () => {
    const setores = Array.from({ length: 16 }, (_, i) => `Opção comprida ${i}`)
    const { rotulos } = desenharGrafico(setores)
    // no setor perto do topo, o texto fica quase vertical
    const topo = rotulos[8]
    expect(Math.abs(topo.rotacao)).toBeGreaterThan(80)
    for (const r of rotulos) {
      expect(larguraDoTexto(r.texto, r.tamanho)).toBeLessThan(RAIO)
    }
  })

  it('mantém tudo dentro da área do desenho', () => {
    for (const n of [2, 3, 11, 26]) {
      const { divisorias, rotulos } = desenharGrafico(Array.from({ length: n }, (_, i) => `S${i}`))
      for (const l of divisorias) {
        for (const [x, y] of [[l.x1, l.y1], [l.x2, l.y2]]) {
          expect(x).toBeGreaterThanOrEqual(0)
          expect(x).toBeLessThanOrEqual(LARGURA)
          expect(y).toBeGreaterThanOrEqual(0)
          expect(y).toBeLessThanOrEqual(ALTURA)
        }
      }
      for (const r of rotulos) expect(r.tamanho).toBeGreaterThan(8)
    }
  })
})
