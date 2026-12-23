import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import Abertura, { DURACAO_DA_ABERTURA } from './Abertura'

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
})
