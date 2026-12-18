import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import Grafico from '../../components/Grafico/Grafico'
import { buscarGrafico, graficos } from '../../content/graficos'
import { useTelaAcesa } from '../../lib/telaAcesa'
import { abrirNaHorizontal, sairDaTelaCheia, useEmTelaCheia, useNaVertical } from '../../lib/telaCheia'

export default function GraficoAberto() {
  const { id } = useParams()
  const navigate = useNavigate()
  const definicao = buscarGrafico(id)
  const naVertical = useNaVertical()
  const emTelaCheia = useEmTelaCheia()
  const podeTelaCheia = typeof document !== 'undefined' && document.fullscreenEnabled

  useTelaAcesa(!!definicao)
  useEffect(() => () => sairDaTelaCheia(), [])

  if (!definicao) {
    return (
      <main className="conteudo">
        <h1>{graficos.titulo}</h1>
        <p>Este gráfico não foi encontrado.</p>
        <Link to="/graficos" className="botao secundario">
          Ver os gráficos
        </Link>
      </main>
    )
  }

  return (
    <main className="grafico-aberto">
      <h1 className="grafico-aberto-titulo">{definicao.titulo}</h1>
      <div className="grafico-aberto-acoes">
        {podeTelaCheia && !emTelaCheia && (
          <button type="button" className="botao-discreto" onClick={() => abrirNaHorizontal()}>
            Tela cheia
          </button>
        )}
        <button type="button" className="botao-discreto" onClick={() => navigate('/graficos')}>
          Fechar
        </button>
      </div>
      <Grafico definicao={definicao} />
      {naVertical && (
        <div className="girar" role="alert">
          <svg className="girar-icone" viewBox="0 0 64 64" aria-hidden="true">
            <rect className="girar-celular" x="22" y="14" width="20" height="36" rx="4" />
            <path d="M44 8 A22 22 0 0 1 56 26" />
            <path d="M56 26 l-5.5 -2.5 M56 26 l1.5 -5.8" />
          </svg>
          <p>{graficos.girar}</p>
          <button type="button" className="botao secundario" onClick={() => navigate('/graficos')}>
            Fechar
          </button>
        </div>
      )}
    </main>
  )
}
