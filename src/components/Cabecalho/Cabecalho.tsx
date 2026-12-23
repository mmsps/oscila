import { Link, useLocation } from 'react-router'
import { useTextos } from '../../content/interface'

// Título da tela, com o ícone do Oscila à direita, que leva à tela Sobre.
export default function Cabecalho({ titulo }: { titulo: string }) {
  const { sobre } = useTextos()
  const { pathname } = useLocation()
  const icone = <img src={`${import.meta.env.BASE_URL}icone.svg`} alt="" width="40" height="40" />
  return (
    <header className="cabecalho">
      <h1>{titulo}</h1>
      {pathname === '/sobre' ? (
        <span className="cabecalho-icone">{icone}</span>
      ) : (
        <Link to="/sobre" className="cabecalho-icone" aria-label={sobre.titulo}>
          {icone}
        </Link>
      )}
    </header>
  )
}
