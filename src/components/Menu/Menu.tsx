import { NavLink } from 'react-router'
import { useIdioma } from '../../lib/idioma'

const itens = [
  { para: '/', rotulo: 'Início' },
  { para: '/consagrar', rotulo: 'Consagrar' },
  { para: '/treinar', rotulo: 'Treinar' },
  { para: '/graficos', rotulo: 'Gráficos' },
  { para: '/sobre', rotulo: 'Sobre' },
]

export default function Menu() {
  const { t } = useIdioma()
  return (
    <nav className="menu" aria-label={t('Menu principal')}>
      <ul>
        {itens.map((item) => (
          <li key={item.para}>
            <NavLink to={item.para} end={item.para === '/'}>
              {t(item.rotulo)}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
