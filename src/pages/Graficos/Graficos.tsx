import { useNavigate } from 'react-router'
import Grafico from '../../components/Grafico/Grafico'
import { graficos } from '../../content/graficos'
import { useIdioma } from '../../lib/idioma'
import { abrirNaHorizontal } from '../../lib/telaCheia'

export default function Graficos() {
  const navigate = useNavigate()
  const { t } = useIdioma()

  function abrir(id: string) {
    // A tela cheia precisa ser pedida no próprio toque; navegamos logo em seguida.
    abrirNaHorizontal()
    navigate(`/graficos/${id}`)
  }

  return (
    <section>
      <h1>{t(graficos.titulo)}</h1>
      <p>{t(graficos.introducao)}</p>
      <ul className="lista-graficos">
        {graficos.graficos.map((g) => (
          <li key={g.id}>
            <button type="button" className="cartao-grafico" onClick={() => abrir(g.id)}>
              <Grafico definicao={g} />
              <span className="cartao-grafico-titulo">{t(g.titulo)}</span>
              {g.descricao && <span className="nota">{t(g.descricao)}</span>}
              {g.fonte && <span className="cartao-grafico-fonte">{t(g.fonte)}</span>}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
