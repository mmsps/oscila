import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import App from './App'

const telas = [
  { rota: '/', titulo: 'Oscila' },
  { rota: '/consagrar', titulo: 'Consagrar o pêndulo' },
  { rota: '/treinar', titulo: 'Treinar sim e não' },
  { rota: '/graficos', titulo: 'Gráficos' },
  { rota: '/sobre', titulo: 'Sobre' },
]

describe('navegação', () => {
  it.each(telas)('abre a tela $rota com o título "$titulo" e o menu', ({ rota, titulo }) => {
    const html = renderToString(
      <MemoryRouter initialEntries={[rota]}>
        <App />
      </MemoryRouter>,
    )
    expect(html).toContain(`<h1>${titulo}</h1>`)
    expect(html).toContain('aria-label="Menu principal"')
    for (const tela of telas) {
      expect(html).toContain(`href="${tela.rota}"`)
    }
  })
})
