import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import Abertura, { DURACAO_DA_ABERTURA, ajusteDaTela, movimentoAte } from './Abertura'

describe('abertura', () => {
  it('mostra o ícone e o nome do Oscila', () => {
    const html = renderToString(<Abertura />)
    expect(html).toContain('class="abertura"')
    expect(html).toContain('class="abertura-icone"')
    expect(html).toContain('Oscila')
  })

  it('dura entre 2 e 3 segundos', () => {
    expect(DURACAO_DA_ABERTURA).toBeGreaterThanOrEqual(2000)
    expect(DURACAO_DA_ABERTURA).toBeLessThanOrEqual(3000)
  })

  it('leva o ícone até o tamanho e o centro do ícone da tela de início', () => {
    const abertura = { left: 125, top: 325, width: 144, height: 144 }
    const inicio = { left: 149, top: 72, width: 96, height: 96 }
    expect(movimentoAte(abertura, inicio)).toBe(`translate(0px, -277px) scale(${96 / 144})`)
  })

  it('desce o ícone até o centro da tela inteira quando há barra de três botões', () => {
    // Tela de 873: 34 da barra de status, 791 da abertura e 48 da barra de botões.
    expect(34 + 791 / 2 + ajusteDaTela(873, 791).desvio).toBe(873 / 2)
  })

  it('começa no centro da tela mesmo com a página ainda encostada no topo', () => {
    const { desvio, inicial } = ajusteDaTela(873, 791)
    expect(791 / 2 + desvio + inicial).toBe(873 / 2)
  })

  it('não desloca o ícone sem a barra de três botões', () => {
    expect(ajusteDaTela(873, 873)).toEqual({ desvio: 0, inicial: 0 })
    expect(ajusteDaTela(873, 839)).toEqual({ desvio: 0, inicial: 0 })
  })
})
