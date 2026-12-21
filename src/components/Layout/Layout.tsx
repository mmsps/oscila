import { Outlet } from 'react-router'
import EscolhaDeIdioma from '../EscolhaDeIdioma/EscolhaDeIdioma'
import Menu from '../Menu/Menu'

export default function Layout() {
  return (
    <div className="layout">
      <header className="topo">
        <EscolhaDeIdioma />
      </header>
      <main className="conteudo">
        <Outlet />
      </main>
      <Menu />
    </div>
  )
}
