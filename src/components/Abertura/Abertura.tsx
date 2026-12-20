import { useEffect, useState } from 'react'

// Tela de abertura: o ícone do Oscila com o pêndulo balançando, por cerca de 2,5 segundos.
// Um toque pula a abertura.
export const DURACAO_DA_ABERTURA = 2500
const DURACAO_DO_SUMICO = 400

export default function Abertura() {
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
      <svg className="abertura-icone" viewBox="0 0 512 512">
        <rect width="512" height="512" rx="96" fill="#3f4a5c" />
        <g className="abertura-pendulo">
          <line x1="256" y1="96" x2="256" y2="316" stroke="#f6f3ee" strokeWidth="10" strokeLinecap="round" />
          <path d="M256 316 L296 360 L256 430 L216 360 Z" fill="#f6f3ee" />
        </g>
      </svg>
      <p className="abertura-nome">Oscila</p>
    </div>
  )
}
