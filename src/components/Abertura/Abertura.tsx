import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// Tela de abertura: o ícone do Oscila com o pêndulo balançando, por cerca de 2,5 segundos.
// No fim, o ícone encolhe e desliza até o lugar do ícone da tela de início, que é o mesmo desenho.
// Nas outras telas, a abertura só some aos poucos. Um toque pula a abertura.
export const DURACAO_DA_ABERTURA = 2500
const DURACAO_DO_SUMICO = 800

type Retangulo = { left: number; top: number; width: number; height: number }

// Movimento que leva o ícone da abertura até o tamanho e o lugar de outro.
export function movimentoAte(de: Retangulo, ate: Retangulo) {
  const x = ate.left + ate.width / 2 - (de.left + de.width / 2)
  const y = ate.top + ate.height / 2 - (de.top + de.height / 2)
  return `translate(${x}px, ${y}px) scale(${ate.width / de.width})`
}

export default function Abertura() {
  const [fase, setFase] = useState<'visivel' | 'sumindo' | 'fim'>('visivel')
  const [movimento, setMovimento] = useState<string>()
  const icone = useRef<HTMLDivElement>(null)

  // Esconde o ícone da tela de início até o da abertura chegar no lugar dele.
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('abrindo', fase !== 'fim')
    return () => document.documentElement.classList.remove('abrindo')
  }, [fase])

  function terminar() {
    if (fase !== 'visivel') return
    const destino = document.querySelector('.inicio-icone')
    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (icone.current && destino && !semMovimento) {
      setMovimento(movimentoAte(icone.current.getBoundingClientRect(), destino.getBoundingClientRect()))
    }
    setFase('sumindo')
  }

  useEffect(() => {
    if (fase === 'visivel') {
      const t = setTimeout(terminar, DURACAO_DA_ABERTURA)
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
      className={['abertura', fase === 'sumindo' && 'sumindo', movimento && 'encolhendo'].filter(Boolean).join(' ')}
      aria-hidden="true"
      onClick={terminar}
    >
      <div className="abertura-lugar" ref={icone} style={{ transform: movimento }}>
        <svg className="abertura-icone" viewBox="0 0 512 512">
          <rect width="512" height="512" rx="96" fill="#3f4a5c" />
          <g transform="translate(0 24)">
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
      </div>
      <p className="abertura-nome">Oscila</p>
    </div>
  )
}
