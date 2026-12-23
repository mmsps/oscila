import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import Abertura, { DURACAO_DA_ABERTURA, movimentoAte } from './Abertura'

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
})
