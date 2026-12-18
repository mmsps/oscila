import { Outlet } from 'react-router'
import Menu from '../Menu/Menu'

export default function Layout() {
  return (
    <div className="layout">
      <main className="conteudo">
        <Outlet />
      </main>
      <Menu />
    </div>
  )
}
