import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import Cabecalho from '../../components/Cabecalho/Cabecalho'
import Grafico from '../../components/Grafico/Grafico'
import Zoom from '../../components/Zoom/Zoom'
import { buscarGrafico, useGraficos } from '../../content/graficos'
import { useTextos } from '../../content/interface'
import { useIdioma } from '../../lib/idioma'
import { buscarMeuGrafico } from '../../lib/meusGraficos'
import { salvarPdf, salvarPng } from '../../lib/exportar'
import { useTelaAcesa } from '../../lib/telaAcesa'
import { abrirNaHorizontal, sairDaTelaCheia, useEmTelaCheia, useNaVertical } from '../../lib/telaCheia'

export default function GraficoAberto() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { idioma } = useIdioma()
  const graficos = useGraficos()
  const t = useTextos()
  const meu = buscarMeuGrafico(id)
  const definicao = buscarGrafico(id, idioma) ?? meu
  const naVertical = useNaVertical()
  const emTelaCheia = useEmTelaCheia()
  const podeTelaCheia = typeof document !== 'undefined' && document.fullscreenEnabled

  const area = useRef<HTMLElement>(null)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState(false)

  useTelaAcesa(!!definicao)
  useEffect(() => () => sairDaTelaCheia(), [])

  if (!definicao) {
    return (
      <main className="conteudo">
        <Cabecalho titulo={graficos.titulo} />
        <p>{t.grafico.naoEncontrado}</p>
        <Link to="/graficos" className="botao secundario">
          {t.grafico.verGraficos}
        </Link>
      </main>
    )
  }

  const salvar = async (como: typeof salvarPng) => {
    const svg = area.current?.querySelector<SVGSVGElement>('svg.grafico')
    if (!svg) return
    setSalvando(true)
    setErro(false)
    try {
      await como(svg, definicao.titulo, `oscila-${definicao.id}`)
    } catch {
      setErro(true)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <main className="grafico-aberto" ref={area}>
      <header className="grafico-aberto-topo">
        <h1 className="grafico-aberto-titulo">{definicao.titulo}</h1>
        <div className="grafico-aberto-acoes">
          {podeTelaCheia && !emTelaCheia && (
            <button type="button" className="botao-discreto" onClick={() => abrirNaHorizontal()}>
              {t.grafico.telaCheia}
            </button>
          )}
          {meu && (
            <button type="button" className="botao-discreto" onClick={() => navigate(`/graficos/${meu.id}/editar`)}>
              {t.editor.botaoEditar}
            </button>
          )}
          <button type="button" className="botao-discreto" disabled={salvando} onClick={() => salvar(salvarPng)}>
            {t.grafico.salvarPng}
          </button>
          <button type="button" className="botao-discreto" disabled={salvando} onClick={() => salvar(salvarPdf)}>
            {t.grafico.salvarPdf}
          </button>
          <button type="button" className="botao-discreto" onClick={() => window.print()}>
            {t.grafico.imprimir}
          </button>
          <button type="button" className="botao-discreto" onClick={() => navigate('/graficos')}>
            {t.grafico.fechar}
          </button>
        </div>
      </header>
      {erro && (
        <p className="grafico-aberto-erro" role="alert">
          {t.grafico.erroAoSalvar}
        </p>
      )}
      <Zoom>
        <Grafico definicao={definicao} />
      </Zoom>
      <p className="grafico-aberto-rodape">Oscila</p>
      {naVertical && (
        <div className="girar" role="alert">
          <svg className="girar-icone" viewBox="0 0 64 64" aria-hidden="true">
            <rect className="girar-celular" x="22" y="14" width="20" height="36" rx="4" />
            <path d="M44 8 A22 22 0 0 1 56 26" />
            <path d="M56 26 l-5.5 -2.5 M56 26 l1.5 -5.8" />
          </svg>
          <p>{graficos.girar}</p>
          <button type="button" className="botao secundario" onClick={() => navigate('/graficos')}>
            {t.grafico.fechar}
          </button>
        </div>
      )}
    </main>
  )
}
