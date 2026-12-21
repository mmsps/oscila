import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import App from './App'
import Abertura from './components/Abertura/Abertura'
import { ProvedorDeIdioma } from './lib/idioma'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProvedorDeIdioma>
      <HashRouter>
        <App />
        <Abertura />
      </HashRouter>
    </ProvedorDeIdioma>
  </StrictMode>,
)
