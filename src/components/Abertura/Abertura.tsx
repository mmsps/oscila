import { useEffect, useState } from 'react'

// Tela de abertura: o ícone do Oscila com o pêndulo balançando, por cerca de 2,5 segundos.
// Um toque pula a abertura.
// No Android, o sistema mostra antes o ícone parado, num círculo, e isso não pode ser desligado.
// Por isso a abertura começa igual a ele (forma, tamanho, lugar e ângulo do pêndulo):
// parece uma imagem só, que começa a balançar.
export const DURACAO_DA_ABERTURA = 2500
const DURACAO_DO_SUMICO = 400

// O círculo do sistema fica no centro da tela toda; a abertura, no centro da área entre as barras.
// Com a barra de botões do Android (48 px), maior que a de cima, a diferença é de alguns pixels.
export function desvioDoCentro(alturaDaTela: number, alturaDaArea: number) {
  const barras = alturaDaTela - alturaDaArea
  if (barras < 70 || barras > 96) return 0
  return 48 - barras / 2
}

function desvioNesteAparelho() {
  if (typeof window === 'undefined') return 0
  const noAndroidInstalado =
    /Android/.test(navigator.userAgent) && window.matchMedia('(display-mode: standalone)').matches
  return noAndroidInstalado ? desvioDoCentro(window.screen.height, window.innerHeight) : 0
}

export default function Abertura() {
  const [desvio] = useState(desvioNesteAparelho)
  const [fase, setFase] = useState<'visivel' | 'sumindo' | 'fim'>('visivel')

  useEffect(() => {
    if (fase === 'visivel') {
      const t = setTimeout(() => setFase('sumindo'), DURACAO_DA_ABERTURA)
      return () => clearTimeout(t)
    }
    if (fase === 'sumindo') {
      const t = setTimeout(() => setFase('fim'), DURACAO_DO_SUMICO)
      return () => clearTimeout(t)
    }
  }, [fase])

  if (fase === 'fim') return null

  return (
    <div
      className={fase === 'sumindo' ? 'abertura sumindo' : 'abertura'}
      aria-hidden="true"
      onClick={() => setFase('sumindo')}
    >
      <svg
        className="abertura-icone"
        viewBox="0 0 512 512"
        style={desvio ? { transform: `translateY(${desvio}px)` } : undefined}
      >
        <circle cx="256" cy="256" r="256" fill="#3f4a5c" />
        <g transform="translate(256 256) scale(0.96) translate(-256 -232)">
          <path d="M60 384 A196 196 0 0 1 452 384 Z" fill="#4b5767" stroke="#7d9a8c" strokeWidth="12" strokeLinejoin="round" />
          <g stroke="#8b939c" strokeWidth="4">
            <line x1="86.3" y1="286" x2="209.2" y2="357" />
            <line x1="158" y1="214.3" x2="229" y2="337.2" />
            <line x1="256" y1="188" x2="256" y2="330" />
            <line x1="354" y1="214.3" x2="283" y2="337.2" />
            <line x1="425.7" y1="286" x2="302.8" y2="357" />
          </g>
          <path d="M202 384 A54 54 0 0 1 310 384 Z" fill="#3f4a5c" stroke="#7d9a8c" strokeWidth="8" strokeLinejoin="round" />
          <g className="abertura-pendulo">
            <line x1="256" y1="72" x2="256" y2="258" stroke="#f6f3ee" strokeWidth="12" strokeLinecap="round" />
            <path d="M256 252 L292 294 L256 358 L220 294 Z" fill="#f6f3ee" />
          </g>
        </g>
      </svg>
      <p className="abertura-nome">Oscila</p>
    </div>
  )
}
