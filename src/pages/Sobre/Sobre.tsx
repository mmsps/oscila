import EscolhaDeIdioma from '../../components/EscolhaDeIdioma/EscolhaDeIdioma'
import { useTextos } from '../../content/interface'
import { useIdioma } from '../../lib/idioma'

export default function Sobre() {
  const { sobre } = useTextos()
  const { idioma } = useIdioma()
  return (
    <section>
      <h1>{sobre.titulo}</h1>
      <p className="exemplo">{sobre.exemplo}</p>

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
    </section>
  )
}
