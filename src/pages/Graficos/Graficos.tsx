import { Link, useNavigate } from 'react-router'
import Anuncio from '../../components/Anuncio/Anuncio'
import Cabecalho from '../../components/Cabecalho/Cabecalho'
import Grafico from '../../components/Grafico/Grafico'
import { useGraficos, type DefinicaoDeGrafico } from '../../content/graficos'
import { useTextos } from '../../content/interface'
import { temAnuncio } from '../../lib/anuncios'
import { meusGraficos } from '../../lib/meusGraficos'
import { abrirNaHorizontal } from '../../lib/telaCheia'

// O anúncio fica entre os cartões, depois deste número de gráficos.
const GRAFICOS_ANTES_DO_ANUNCIO = 6

export default function Graficos() {
  const navigate = useNavigate()
  const graficos = useGraficos()
  const { editor: t } = useTextos()
  const meus = meusGraficos()

  function abrir(id: string) {
    // A tela cheia precisa ser pedida no próprio toque; navegamos logo em seguida.
    abrirNaHorizontal()
    navigate(`/graficos/${id}`)
  }

  const lista = (itens: DefinicaoDeGrafico[]) => (
    <ul className="lista-graficos">
      {itens.map((g) => (
        <li key={g.id}>
          <button type="button" className="cartao-grafico" onClick={() => abrir(g.id)}>
            <Grafico definicao={g} />
            <span className="cartao-grafico-titulo">{g.titulo}</span>
            {g.descricao && <span className="nota">{g.descricao}</span>}
            {g.fonte && <span className="cartao-grafico-fonte">{g.fonte}</span>}
          </button>
        </li>
      ))}
    </ul>
  )

  return (
    <section>
      <Cabecalho titulo={graficos.titulo} />
      <p>{graficos.introducao}</p>
      <Link to="/graficos/novo" className="botao secundario criar-grafico">
        {t.criar}
      </Link>
      {meus.length > 0 && (
        <>
          <h2>{t.meusGraficos}</h2>
          {lista(meus)}
          <h2>{t.graficosDoOscila}</h2>
        </>
      )}
      {temAnuncio('graficos') ? (
        <>
          {lista(graficos.graficos.slice(0, GRAFICOS_ANTES_DO_ANUNCIO))}
          <Anuncio lugar="graficos" />
          {lista(graficos.graficos.slice(GRAFICOS_ANTES_DO_ANUNCIO))}
        </>
      ) : (
        lista(graficos.graficos)
      )}
    </section>
  )
}
