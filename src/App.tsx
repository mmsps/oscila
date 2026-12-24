import { Route, Routes } from 'react-router'
import Layout from './components/Layout/Layout'
import Inicio from './pages/Inicio/Inicio'
import Consagrar from './pages/Consagrar/Consagrar'
import Treinar from './pages/Treinar/Treinar'
import Graficos from './pages/Graficos/Graficos'
import Sobre from './pages/Sobre/Sobre'
import EditorDeGrafico from './pages/EditorDeGrafico/EditorDeGrafico'
import GraficoAberto from './pages/GraficoAberto/GraficoAberto'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/consagrar" element={<Consagrar />} />
        <Route path="/treinar" element={<Treinar />} />
        <Route path="/graficos" element={<Graficos />} />
        <Route path="/graficos/novo" element={<EditorDeGrafico />} />
        <Route path="/graficos/:id/editar" element={<EditorDeGrafico />} />
        <Route path="/sobre" element={<Sobre />} />
      </Route>
      {/* Gráfico em tela cheia, sem o menu */}
      <Route path="/graficos/:id" element={<GraficoAberto />} />
    </Routes>
  )
}
