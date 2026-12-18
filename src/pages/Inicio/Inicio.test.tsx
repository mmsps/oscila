import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import App from '../../App'

function renderizar(rota: string) {
  return renderToString(
    <MemoryRouter initialEntries={[rota]}>
      <App />
    </MemoryRouter>,
  )
}

describe('tela inicial', () => {
  it('mostra o nome Oscila e a frase de boas-vindas', () => {
    const html = renderizar('/')
    expect(html).toContain('<h1>Oscila</h1>')
    expect(html).toContain('Boas-vindas')
  })

  it('recomenda o modo avião', () => {
    expect(renderizar('/')).toContain('modo avião')
  })
})
