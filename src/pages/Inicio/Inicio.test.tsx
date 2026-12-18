import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import App from '../../App'

describe('tela inicial', () => {
  it('mostra o nome Oscila e a frase de boas-vindas', () => {
    const html = renderToString(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )
    expect(html).toContain('<h1>Oscila</h1>')
    expect(html).toContain('Boas-vindas')
  })
})
