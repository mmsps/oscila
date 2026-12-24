import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  buscarMeuGrafico,
  excluirMeuGrafico,
  guardarMeuGrafico,
  limparSetores,
  meusGraficos,
  moverItem,
  novoId,
  posicaoAoArrastar,
} from './meusGraficos'

const grafico = { id: 'meu-1', titulo: 'Caminhos', setores: [{ texto: 'Esquerda' }, { texto: 'Direita', cor: '#cfe0d6' }] }

describe('meus gráficos', () => {
  let dados: Map<string, string>
  beforeEach(() => {
    dados = new Map()
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => dados.get(k) ?? null,
      setItem: (k: string, v: string) => void dados.set(k, v),
    })
  })
  afterEach(() => vi.unstubAllGlobals())

  it('guarda, busca, troca e exclui', () => {
    expect(meusGraficos()).toEqual([])
    expect(guardarMeuGrafico(grafico)).toBe(true)
    expect(guardarMeuGrafico({ ...grafico, id: 'meu-2' })).toBe(true)
    expect(buscarMeuGrafico('meu-1')).toEqual(grafico)

    guardarMeuGrafico({ ...grafico, titulo: 'Outro nome' })
    expect(meusGraficos().map((g) => g.titulo)).toEqual(['Outro nome', 'Caminhos'])

    excluirMeuGrafico('meu-1')
    expect(meusGraficos().map((g) => g.id)).toEqual(['meu-2'])
  })

  it('ignora dados estragados', () => {
    dados.set('oscila:meus-graficos', JSON.stringify([null, { id: 'x' }, { ...grafico, setores: [{ texto: 'Um' }] }, grafico]))
    expect(meusGraficos()).toEqual([grafico])
    dados.set('oscila:meus-graficos', '{"nada":1}')
    expect(meusGraficos()).toEqual([])
  })

  it('avisa quando o aparelho não deixa guardar', () => {
    vi.stubGlobal('localStorage', undefined)
    expect(guardarMeuGrafico(grafico)).toBe(false)
  })

  it('tira espaços e opções vazias', () => {
    expect(limparSetores([{ texto: ' Sim ' }, { texto: '  ' }, { texto: 'Não', cor: '#ffffff' }])).toEqual([
      { texto: 'Sim' },
      { texto: 'Não', cor: '#ffffff' },
    ])
  })

  it('muda a ordem das opções', () => {
    const itens = ['a', 'b', 'c', 'd']
    expect(moverItem(itens, 0, 2)).toEqual(['b', 'c', 'a', 'd'])
    expect(moverItem(itens, 3, 0)).toEqual(['d', 'a', 'b', 'c'])
    expect(moverItem(itens, 0, -1)).toEqual(itens)
    expect(moverItem(itens, 3, 4)).toEqual(itens)
    expect(itens).toEqual(['a', 'b', 'c', 'd'])
  })

  it('acha a posição da opção arrastada, sem sair da lista', () => {
    expect(posicaoAoArrastar(1, 20, 52, 4)).toBe(1)
    expect(posicaoAoArrastar(1, 30, 52, 4)).toBe(2)
    expect(posicaoAoArrastar(1, -30, 52, 4)).toBe(0)
    expect(posicaoAoArrastar(1, 900, 52, 4)).toBe(3)
    expect(posicaoAoArrastar(1, -900, 52, 4)).toBe(0)
  })

  it('cria um id próprio para o endereço', () => {
    expect(novoId()).toMatch(/^meu-[a-z0-9]+$/)
  })
})
