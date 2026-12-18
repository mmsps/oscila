import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  avaliar,
  historicoDeTreinos,
  lerCalibracao,
  registrarTreino,
  salvarCalibracao,
  sortearPedidos,
  type Resposta,
} from './treino'

function localStorageDeTeste() {
  const dados = new Map<string, string>()
  return {
    getItem: (k: string) => dados.get(k) ?? null,
    setItem: (k: string, v: string) => void dados.set(k, String(v)),
  }
}

const pedidos: Resposta[] = ['sim', 'nao', 'sim']

describe('calibração', () => {
  beforeEach(() => vi.stubGlobal('localStorage', localStorageDeTeste()))

  it('começa sem calibração', () => {
    expect(lerCalibracao('pendulo')).toBeNull()
  })

  it('guarda o movimento do sim e do não com o instrumento', () => {
    salvarCalibracao('pendulo', 'horario', 'antihorario', new Date('2026-12-18T12:00:00Z'))
    expect(lerCalibracao('pendulo')).toEqual({
      instrumento: 'pendulo',
      sim: 'horario',
      nao: 'antihorario',
      calibradaEm: '2026-12-18T12:00:00.000Z',
    })
  })

  it('ao calibrar de novo, substitui a anterior', () => {
    salvarCalibracao('pendulo', 'vertical', 'horizontal')
    salvarCalibracao('pendulo', 'horizontal', 'vertical')
    expect(lerCalibracao('pendulo')?.sim).toBe('horizontal')
    expect(JSON.parse(localStorage.getItem('oscila:calibracoes')!)).toHaveLength(1)
  })

  it('não aceita o mesmo movimento para sim e não, nem "nenhum movimento"', () => {
    expect(() => salvarCalibracao('pendulo', 'vertical', 'vertical')).toThrow()
    expect(() => salvarCalibracao('pendulo', 'nenhum', 'vertical')).toThrow()
    expect(lerCalibracao('pendulo')).toBeNull()
  })

  it('aceita as diagonais e o infinito', () => {
    salvarCalibracao('pendulo', 'diagonal-direita', 'infinito')
    expect(lerCalibracao('pendulo')).toMatchObject({ sim: 'diagonal-direita', nao: 'infinito' })
  })
})

describe('avaliação do treino', () => {
  it('compara o movimento visto com o movimento calibrado para a resposta', () => {
    const r = avaliar(pedidos, ['vertical', 'horizontal', 'nenhum'], { sim: 'vertical', nao: 'horizontal' })
    expect(r.acertos).toBe(2)
    expect(r.total).toBe(3)
    expect(r.itens.map((i) => i.acertou)).toEqual([true, true, false])
    expect(r.itens[2].movimentoEsperado).toBe('vertical')
  })
})

describe('sorteio dos pedidos', () => {
  it('tem metade sim e metade não', () => {
    const p = sortearPedidos(10)
    expect(p).toHaveLength(10)
    expect(p.filter((r) => r === 'sim')).toHaveLength(5)
    expect(p.filter((r) => r === 'nao')).toHaveLength(5)
  })

  it('muda a ordem conforme o sorteio', () => {
    const a = sortearPedidos(10, () => 0)
    const b = sortearPedidos(10, () => 0.99)
    expect(a).not.toEqual(b)
  })
})

describe('histórico de treinos', () => {
  beforeEach(() => vi.stubGlobal('localStorage', localStorageDeTeste()))

  it('guarda cada treino com o instrumento, em ordem', () => {
    registrarTreino('pendulo', 2, 3, { sim: 'vertical', nao: 'horizontal' }, new Date('2026-12-01T00:00:00Z'))
    registrarTreino('pendulo', 3, 3, { sim: 'vertical', nao: 'horizontal' }, new Date('2026-12-02T00:00:00Z'))
    const historico = historicoDeTreinos('pendulo')
    expect(historico.map((t) => t.acertos)).toEqual([2, 3])
    expect(historico[0]).toMatchObject({ instrumento: 'pendulo', total: 3, calibracao: { sim: 'vertical' } })
  })

  it('mantém só os últimos 100 treinos', () => {
    for (let i = 0; i < 105; i++) registrarTreino('pendulo', i, 105, { sim: 'vertical', nao: 'horizontal' })
    const historico = historicoDeTreinos('pendulo')
    expect(historico).toHaveLength(100)
    expect(historico[0].acertos).toBe(5)
  })
})
