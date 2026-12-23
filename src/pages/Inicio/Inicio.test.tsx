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

  it('mostra o ícone do Oscila acima do título', () => {
    const html = renderizar('/')
    expect(html).toContain('icone.svg')
    expect(html.indexOf('icone.svg')).toBeLessThan(html.indexOf('<h1>Oscila</h1>'))
  })

  it('recomenda o modo avião', () => {
    expect(renderizar('/')).toContain('modo avião')
  })
})
