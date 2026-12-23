import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import Cabecalho from '../../components/Cabecalho/Cabecalho'
import BarraDeProgresso from '../../components/BarraDeProgresso/BarraDeProgresso'
import ConteudoDoPasso from '../../components/ConteudoDoPasso/ConteudoDoPasso'
import { useConsagracao } from '../../content/consagracao'
import { useTextos } from '../../content/interface'
import { consagracaoConcluida, registrarConsagracao } from '../../lib/consagracao'
import { useFormatarData } from '../../lib/idioma'

export default function Consagrar() {
  const { instrumento, titulo, passos, conclusao } = useConsagracao()
  const total = passos.length
  const t = useTextos()
  const formatarData = useFormatarData()
  // índice do passo atual; quando igual a total, mostra a conclusão
  const [indice, setIndice] = useState(0)
  const [registro, setRegistro] = useState(() => consagracaoConcluida(instrumento))
  const tituloRef = useRef<HTMLHeadingElement>(null)
  const primeiraRenderizacao = useRef(true)

  useEffect(() => {
    if (primeiraRenderizacao.current) {
      primeiraRenderizacao.current = false
      return
    }
    window.scrollTo({ top: 0 })
    tituloRef.current?.focus()
  }, [indice])

  function avancar() {
    if (indice === total - 1) setRegistro(registrarConsagracao(instrumento))
    setIndice(indice + 1)
  }

  if (indice === total) {
    return (
      <section className="passo-a-passo conclusao">
        <Cabecalho titulo={titulo} />
        <h2 ref={tituloRef} tabIndex={-1}>
          {conclusao.titulo}
        </h2>
        <p>{conclusao.texto}</p>
        {registro && <p className="nota">{t.consagrar.concluidaEm(formatarData(registro.concluidaEm))}</p>}
        <div className="botoes">
          <button type="button" className="botao secundario" onClick={() => setIndice(0)}>
            {t.consagrar.reverPassos}
          </button>
          <Link to="/treinar" className="botao primario">
            {t.consagrar.irParaTreino}
          </Link>
        </div>
      </section>
    )
  }

  const passo = passos[indice]
  const ultimo = indice === total - 1

  return (
    <section className="passo-a-passo">
      <Cabecalho titulo={titulo} />
      {indice === 0 && registro && (
        <p className="nota">
          {t.consagrar.voceConcluiu(formatarData(registro.concluidaEm))}
        </p>
      )}
      <BarraDeProgresso atual={indice + 1} total={total} />
      <h2 ref={tituloRef} tabIndex={-1}>
        {passo.titulo}
      </h2>
      {passo.subtitulo && <p className="subtitulo">{passo.subtitulo}</p>}
      <ConteudoDoPasso blocos={passo.blocos} />
      <div className="botoes">
        <button
          type="button"
          className="botao secundario"
          onClick={() => setIndice(indice - 1)}
          disabled={indice === 0}
        >
          {t.voltar}
        </button>
        <button type="button" className="botao primario" onClick={avancar}>
          {ultimo ? t.consagrar.concluir : t.consagrar.proximo}
        </button>
      </div>
    </section>
  )
}
