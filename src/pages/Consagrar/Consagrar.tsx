import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import BarraDeProgresso from '../../components/BarraDeProgresso/BarraDeProgresso'
import ConteudoDoPasso from '../../components/ConteudoDoPasso/ConteudoDoPasso'
import { consagracao } from '../../content/consagracao'
import { consagracaoConcluida, registrarConsagracao } from '../../lib/consagracao'
import { formatarData, useIdioma } from '../../lib/idioma'
import { traduzirTextos } from '../../lib/traducao'

const { instrumento } = consagracao
const total = consagracao.passos.length

export default function Consagrar() {
  const { t, locale } = useIdioma()
  const { titulo, passos, conclusao } = useMemo(() => traduzirTextos(consagracao, t), [t])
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
        <h1>{titulo}</h1>
        <h2 ref={tituloRef} tabIndex={-1}>
          {conclusao.titulo}
        </h2>
        <p>{conclusao.texto}</p>
        {registro && (
          <p className="nota">{t('Concluída em {data}.', { data: formatarData(registro.concluidaEm, locale) })}</p>
        )}
        <div className="botoes">
          <button type="button" className="botao secundario" onClick={() => setIndice(0)}>
            {t('Rever os passos')}
          </button>
          <Link to="/treinar" className="botao primario">
            {t('Ir para o treino')}
          </Link>
        </div>
      </section>
    )
  }

  const passo = passos[indice]
  const ultimo = indice === total - 1

  return (
    <section className="passo-a-passo">
      <h1>{titulo}</h1>
      {indice === 0 && registro && (
        <p className="nota">
          {t('Você concluiu a consagração em {data}. Pode refazer quando quiser.', {
            data: formatarData(registro.concluidaEm, locale),
          })}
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
          {t('Voltar')}
        </button>
        <button type="button" className="botao primario" onClick={avancar}>
          {ultimo ? t('Concluir') : t('Próximo')}
        </button>
      </div>
    </section>
  )
}
