import { afterEach, describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import App from '../../App'
import { anuncios } from '../../lib/anuncios'

const renderizar = (rota: string) =>
  renderToString(
    <MemoryRouter initialEntries={[rota]}>
      <App />
    </MemoryRouter>,
  )

describe('anúncios', () => {
  const original = structuredClone(anuncios)
  afterEach(() => void Object.assign(anuncios, structuredClone(original)))
  const ligar = () => Object.assign(anuncios, { cliente: 'ca-pub-1', blocos: { graficos: '11', sobre: '22' } })

  it('não aparecem sem uma conta configurada', () => {
    Object.assign(anuncios, { cliente: '', blocos: { graficos: '', sobre: '' } })
    for (const rota of ['/graficos', '/sobre']) expect(renderizar(rota)).not.toContain('anuncio')
  })

  it('aparecem uma vez na lista de gráficos e no Sobre', () => {
    ligar()
    for (const [rota, bloco] of [['/graficos', '11'], ['/sobre', '22']]) {
      const html = renderizar(rota)
      expect(html.match(/<ins /g)).toHaveLength(1)
      expect(html).toContain(`data-ad-slot="${bloco}"`)
    }
  })

  it.each(['/', '/consagrar', '/treinar', '/graficos/sim-nao-talvez', '/graficos/novo'])(
    'nunca aparecem na tela %s',
    (rota) => {
      ligar()
      expect(renderizar(rota)).not.toContain('<ins ')
    },
  )
})
