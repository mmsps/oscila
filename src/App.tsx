import { Route, Routes } from 'react-router'
import Inicio from './pages/Inicio/Inicio'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
    </Routes>
  )
}
