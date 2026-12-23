import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import Abertura, { DURACAO_DA_ABERTURA, desvioDoCentro } from './Abertura'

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

  it('acompanha o centro do círculo do Android quando há barra de botões', () => {
    expect(desvioDoCentro(873, 792)).toBe(7.5)
    expect(desvioDoCentro(873, 873)).toBe(0)
    expect(desvioDoCentro(873, 816)).toBe(0)
    expect(desvioDoCentro(393, 873)).toBe(0)
  })
})
