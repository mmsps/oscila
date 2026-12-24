import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import App from './App'
import pacote from '../package.json'
import { ProvedorDeIdioma, type Idioma } from './lib/idioma'

const telas = [
  { rota: '/', titulo: 'Oscila' },
  { rota: '/consagrar', titulo: 'Consagrar o pêndulo' },
  { rota: '/treinar', titulo: 'Treinar sim e não' },
  { rota: '/graficos', titulo: 'Gráficos' },
  { rota: '/sobre', titulo: 'Sobre o Oscila' },
]

describe('gráfico aberto', () => {
  it('abre um gráfico em tela cheia, sem o menu', () => {
    const html = renderToString(
      <MemoryRouter initialEntries={['/graficos/sim-nao-talvez']}>
        <App />
      </MemoryRouter>,
    )
    expect(html).toContain('Sim, Não e Talvez')
    expect(html).toContain('class="grafico"')
    expect(html).not.toContain('aria-label="Menu principal"')
  })

  it('avisa quando o gráfico não existe', () => {
    const html = renderToString(
      <MemoryRouter initialEntries={['/graficos/nao-existe']}>
        <App />
      </MemoryRouter>,
    )
    expect(html).toContain('não foi encontrado')
  })
})

describe('editor de gráfico', () => {
  const renderizar = (rota: string) =>
    renderToString(
      <MemoryRouter initialEntries={[rota]}>
        <App />
      </MemoryRouter>,
    )

  it('abre a criação de um gráfico a partir da lista', () => {
    expect(renderizar('/graficos')).toContain('href="/graficos/novo"')
    const html = renderizar('/graficos/novo')
    expect(html).toContain('<h1>Criar gráfico</h1>')
    expect(html).toContain('class="grafico"')
  })

  it('avisa quando o gráfico a editar não existe', () => {
    expect(renderizar('/graficos/meu-nada/editar')).toContain('não foi encontrado')
  })
})

describe('sobre', () => {
  it('mostra a versão do app', () => {
    const html = renderToString(
      <MemoryRouter initialEntries={['/sobre']}>
        <App />
      </MemoryRouter>,
    )
    expect(html).toContain(`Versão ${pacote.version}`)
  })
})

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

describe('ícone no cabeçalho', () => {
  const renderizar = (rota: string) =>
    renderToString(
      <MemoryRouter initialEntries={[rota]}>
        <App />
      </MemoryRouter>,
    )

  it.each(['/consagrar', '/treinar', '/graficos'])('leva da tela %s ao Sobre', (rota) => {
    expect(renderizar(rota)).toMatch(/<a [^>]*aria-label="Sobre o Oscila"[^>]*href="\/sobre"/)
  })

  it('não é um link na própria tela Sobre', () => {
    const html = renderizar('/sobre')
    expect(html).toContain('<span class="cabecalho-icone">')
    expect(html).not.toContain('aria-label="Sobre o Oscila"')
  })
})

describe('idiomas', () => {
  const renderizarEm = (idioma: Idioma, rota: string) =>
    renderToString(
      <ProvedorDeIdioma inicial={idioma}>
        <MemoryRouter initialEntries={[rota]}>
          <App />
        </MemoryRouter>
      </ProvedorDeIdioma>,
    )

  it('mostra o app em inglês', () => {
    const html = renderizarEm('en', '/treinar')
    expect(html).toContain('<h1>Practice yes and no</h1>')
    expect(html).toContain('aria-label="Main menu"')
  })

  it('mostra o app em espanhol', () => {
    const html = renderizarEm('es', '/consagrar')
    expect(html).toContain('<h1>Consagrar el péndulo</h1>')
    expect(html).toContain('>Siguiente<')
  })

  it('abre um gráfico traduzido', () => {
    expect(renderizarEm('en', '/graficos/sim-nao-talvez')).toContain('Yes, No and Maybe')
  })

  it('deixa escolher o idioma no início', () => {
    const html = renderizarEm('pt', '/')
    for (const nome of ['Português', 'English', 'Español']) expect(html).toContain(nome)
  })
})
