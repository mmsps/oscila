import { Fragment } from 'react'
import Anuncio from '../../components/Anuncio/Anuncio'
import Cabecalho from '../../components/Cabecalho/Cabecalho'
import EscolhaDeIdioma from '../../components/EscolhaDeIdioma/EscolhaDeIdioma'
import { useTextos } from '../../content/interface'
import { useIdioma } from '../../lib/idioma'

export default function Sobre() {
  const { sobre } = useTextos()
  const { idioma } = useIdioma()
  return (
    <section>
      <Cabecalho titulo={sobre.titulo} />

      {sobre.secoes.map((secao) => (
        <Fragment key={secao.titulo}>
          <h2 className="sobre-subtitulo">{secao.titulo}</h2>
          {secao.paragrafos.map((texto) => (
            <p key={texto}>{texto}</p>
          ))}
          {secao.itens && (
            <ul className="sobre-lista">
              {secao.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {secao.final && <p>{secao.final}</p>}
        </Fragment>
      ))}
      <p className="sobre-fonte">{sobre.fonte}</p>

      <h2 className="sobre-subtitulo">{sobre.instalarTitulo}</h2>
      <p>{sobre.instalarTexto}</p>
      <p>{sobre.semInternet}</p>

      <EscolhaDeIdioma />

      <p>
        <a className="sobre-link" href={`${import.meta.env.BASE_URL}privacidade.html#${idioma}`}>
          {sobre.privacidade}
        </a>
      </p>

      <p className="sobre-versao">{sobre.versao(__VERSAO__)}</p>

      <Anuncio lugar="sobre" />
    </section>
  )
}
