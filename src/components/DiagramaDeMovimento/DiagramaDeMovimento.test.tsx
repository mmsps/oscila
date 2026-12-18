import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import DiagramaDeMovimento from './DiagramaDeMovimento'
import { movimentosDoInstrumento } from '../../lib/instrumentos'

describe('diagrama de movimento', () => {
  it.each(movimentosDoInstrumento.pendulo)('desenha o movimento %s com seta e descrição', (movimento) => {
    const html = renderToString(<DiagramaDeMovimento movimento={movimento} />)
    expect(html).toContain('role="img"')
    expect(html).toMatch(/aria-label="Movimento [a-zá-ú -]+"/)
    expect(html).toContain('class="diagrama-seta"')
  })

  it('usa objetos iguais no vertical e diferentes no horizontal', () => {
    const vertical = renderToString(<DiagramaDeMovimento movimento="vertical" />)
    const horizontal = renderToString(<DiagramaDeMovimento movimento="horizontal" />)
    expect(vertical.match(/<circle/g)).toHaveLength(2)
    expect(horizontal).toContain('<rect')
    expect(horizontal.match(/<circle/g)).toHaveLength(1)
  })
})
