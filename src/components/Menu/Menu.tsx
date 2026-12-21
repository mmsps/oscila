import { NavLink } from 'react-router'
import { useTextos } from '../../content/interface'

export default function Menu() {
  const { menu } = useTextos()
  const itens = [
    { para: '/', rotulo: menu.inicio },
    { para: '/consagrar', rotulo: menu.consagrar },
    { para: '/treinar', rotulo: menu.treinar },
    { para: '/graficos', rotulo: menu.graficos },
    { para: '/sobre', rotulo: menu.sobre },
  ]
  return (
    <nav className="menu" aria-label={menu.rotulo}>
      <ul>
        {itens.map((item) => (
          <li key={item.para}>
            <NavLink to={item.para} end={item.para === '/'}>
              {item.rotulo}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
