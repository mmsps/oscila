import { NavLink } from 'react-router'

const itens = [
  { para: '/', rotulo: 'Início' },
  { para: '/consagrar', rotulo: 'Consagrar' },
  { para: '/treinar', rotulo: 'Treinar' },
  { para: '/graficos', rotulo: 'Gráficos' },
  { para: '/sobre', rotulo: 'Sobre' },
]

export default function Menu() {
  return (
    <nav className="menu" aria-label="Menu principal">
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
