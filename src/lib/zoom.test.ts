import { describe, expect, it } from 'vitest'
import {
  ESCALA_DO_TOQUE,
  ESCALA_MAXIMA,
  VISTA_INTEIRA,
  ampliarEmVolta,
  ampliarNoPonto,
  arrastar,
  limitar,
  pinca,
  pontoDoGrafico,
  soltar,
  transformacao,
} from './zoom'

const L = 800
const A = 400
const naTela = (v: { escala: number; x: number; y: number }, p: { x: number; y: number }) => ({
  x: v.x + v.escala * p.x,
  y: v.y + v.escala * p.y,
})

describe('zoom do gráfico', () => {
  it('um toque amplia e leva o ponto tocado para o centro', () => {
    const v = ampliarNoPonto(VISTA_INTEIRA, { x: 300, y: 150 }, L, A)
    expect(v.escala).toBe(ESCALA_DO_TOQUE)
    expect(naTela(v, { x: 300, y: 150 })).toEqual({ x: L / 2, y: A / 2 })
  })

  it('perto da borda, amplia sem mostrar espaço vazio', () => {
    const v = ampliarNoPonto(VISTA_INTEIRA, { x: 5, y: 5 }, L, A)
    expect(v.x).toBe(0)
    expect(v.y).toBe(0)
    const fim = ampliarNoPonto(VISTA_INTEIRA, { x: L - 5, y: A - 5 }, L, A)
    expect(fim.x).toBe(L * (1 - ESCALA_DO_TOQUE))
    expect(fim.y).toBe(A * (1 - ESCALA_DO_TOQUE))
  })

  it('na pinça, o ponto entre os dedos continua entre os dedos', () => {
    const inicio = { escala: 2, x: -200, y: -100 }
    const meio = { x: 420, y: 210 }
    const p = pontoDoGrafico(inicio, meio)
    const v = pinca(inicio, meio, 100, meio, 150, L, A)
    expect(v.escala).toBe(3)
    expect(naTela(v, p).x).toBeCloseTo(meio.x)
    expect(naTela(v, p).y).toBeCloseTo(meio.y)
  })

  it('juntar os dedos volta ao gráfico inteiro, nunca menor', () => {
    const inicio = ampliarNoPonto(VISTA_INTEIRA, { x: 600, y: 300 }, L, A)
    const v = pinca(inicio, { x: 400, y: 200 }, 300, { x: 400, y: 200 }, 20, L, A)
    expect(v).toEqual(VISTA_INTEIRA)
    expect(soltar({ escala: 1.03, x: -10, y: -5 })).toEqual(VISTA_INTEIRA)
  })

  it('não passa da escala máxima', () => {
    expect(limitar({ escala: 50, x: 0, y: 0 }, L, A).escala).toBe(ESCALA_MAXIMA)
  })

  it('arrastar move a vista ampliada dentro dos limites', () => {
    const inicio = { escala: 2, x: -400, y: -200 }
    expect(arrastar(inicio, 100, 50, L, A)).toEqual({ escala: 2, x: -300, y: -150 })
    expect(arrastar(inicio, 1000, 1000, L, A)).toEqual({ escala: 2, x: 0, y: 0 })
  })

  it('a roda do mouse amplia em volta do cursor', () => {
    const cursor = { x: 200, y: 100 }
    const v = ampliarEmVolta(VISTA_INTEIRA, cursor, 2, L, A)
    expect(naTela(v, cursor)).toEqual(cursor)
  })

  it('nunca gira o gráfico', () => {
    const vistas = [
      VISTA_INTEIRA,
      ampliarNoPonto(VISTA_INTEIRA, { x: 123, y: 321 }, L, A),
      pinca({ escala: 2, x: -100, y: -50 }, { x: 0, y: 0 }, 10, { x: 50, y: 60 }, 40, L, A),
    ]
    for (const v of vistas) {
      expect(Object.keys(v).sort()).toEqual(['escala', 'x', 'y'])
      expect(transformacao(v)).not.toMatch(/rotate|matrix|skew/)
    }
  })
})
