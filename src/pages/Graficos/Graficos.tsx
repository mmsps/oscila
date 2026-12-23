import { useNavigate } from 'react-router'
import Cabecalho from '../../components/Cabecalho/Cabecalho'
import Grafico from '../../components/Grafico/Grafico'
import { useGraficos } from '../../content/graficos'
import { abrirNaHorizontal } from '../../lib/telaCheia'

export default function Graficos() {
  const navigate = useNavigate()
  const graficos = useGraficos()

  function abrir(id: string) {
    // A tela cheia precisa ser pedida no próprio toque; navegamos logo em seguida.
    abrirNaHorizontal()
    navigate(`/graficos/${id}`)
  }

  return (
    <section>
      <Cabecalho titulo={graficos.titulo} />
      <p>{graficos.introducao}</p>
      <ul className="lista-graficos">
        {graficos.graficos.map((g) => (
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
    </section>
  )
}
