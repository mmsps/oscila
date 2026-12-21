import Aviso from '../../components/Aviso/Aviso'
import EscolhaDeIdioma from '../../components/EscolhaDeIdioma/EscolhaDeIdioma'
import { useTextos } from '../../content/interface'

export default function Inicio() {
  const { inicio } = useTextos()
  return (
    <section className="inicio">
      <h1>Oscila</h1>
      <p>{inicio.boasVindas}</p>
      <Aviso titulo={inicio.avisoTitulo}>{inicio.avisoTexto}</Aviso>
      <EscolhaDeIdioma />
    </section>
  )
}
