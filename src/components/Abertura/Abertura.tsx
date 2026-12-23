import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'

// Tela de abertura, por cerca de 2,5 segundos. Começa com o ícone parado no mesmo lugar em que o
// Android o mostra antes de abrir o app; depois o nome aparece e o pêndulo balança.
// No fim, o ícone e o nome encolhem e deslizam até o ícone e o título da tela de início.
// Nas outras telas, a abertura só some aos poucos. Um toque pula a abertura.
export const DURACAO_DA_ABERTURA = 2500
const DURACAO_DO_SUMICO = 800

type Retangulo = { left: number; top: number; width: number; height: number }

// Movimento que leva o ícone ou o nome da abertura até o tamanho e o lugar de outro.
export function movimentoAte(de: Retangulo, ate: Retangulo) {
  const x = ate.left + ate.width / 2 - (de.left + de.width / 2)
  const y = ate.top + ate.height / 2 - (de.top + de.height / 2)
  return `translate(${x}px, ${y}px) scale(${ate.width / de.width})`
}

// O Android centraliza o ícone dele na tela inteira, e a abertura ocupa só o espaço entre a barra de
// status e a de navegação. Com a barra de três botões (48 px), que é mais alta que a de status, o centro
// da tela fica um pouco abaixo do centro da abertura. Com navegação por gestos não há como saber a
// altura de cada barra, e o ícone fica no centro da abertura.
const BARRA_DE_BOTOES = 48

// Nos primeiros instantes, o Chrome mostra a página encostada no topo da tela e só depois a desce até
// abaixo da barra de status. O ícone começa mais baixo, na altura dessa barra (`inicial`), para não
// aparecer fora do lugar; a animação abertura-assentar, no CSS, tira essa altura quando a página desce.
export function ajusteDaTela(alturaDaTela: number, alturaDaJanela: number) {
  const barras = alturaDaTela - alturaDaJanela
  if (barras < 68 || barras > 100) return { desvio: 0, inicial: 0 }
  return { desvio: BARRA_DE_BOTOES - barras / 2, inicial: barras - BARRA_DE_BOTOES }
}

function medirAjuste() {
  const instalado = window.matchMedia('(display-mode: standalone) and (orientation: portrait)').matches
  if (!instalado || !/Android/.test(navigator.userAgent)) return { desvio: 0, inicial: 0 }
  return ajusteDaTela(window.screen.height, window.innerHeight)
}

export default function Abertura() {
  const [fase, setFase] = useState<'visivel' | 'sumindo' | 'fim'>('visivel')
  const [movimento, setMovimento] = useState<{ icone: string; nome: string }>()
  const [ajuste, setAjuste] = useState({ desvio: 0, inicial: 0 })
  const icone = useRef<HTMLDivElement>(null)
  const nome = useRef<HTMLParagraphElement>(null)

  // Ao abrir, o Android pode mudar a altura da janela: mede de novo quando isso acontece.
  useLayoutEffect(() => {
    const medir = () => setAjuste(medirAjuste())
    medir()
    window.addEventListener('resize', medir)
    return () => window.removeEventListener('resize', medir)
  }, [])

  // Esconde o ícone e o título da tela de início até os da abertura chegarem no lugar deles.
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('abrindo', fase !== 'fim')
    return () => document.documentElement.classList.remove('abrindo')
  }, [fase])

  function terminar() {
    if (fase !== 'visivel') return
    const iconeDoInicio = document.querySelector('.inicio-icone')
    const tituloDoInicio = document.querySelector('.inicio h1')
    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (icone.current && nome.current && iconeDoInicio && tituloDoInicio && !semMovimento) {
      setMovimento({
        icone: movimentoAte(icone.current.getBoundingClientRect(), iconeDoInicio.getBoundingClientRect()),
        nome: movimentoAte(nome.current.getBoundingClientRect(), tituloDoInicio.getBoundingClientRect()),
      })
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
      <div
        className="abertura-conjunto"
        style={{ top: ajuste.desvio, '--altura-inicial': `${ajuste.inicial}px` } as CSSProperties}
      >
        <div className="abertura-lugar" ref={icone} style={{ transform: movimento?.icone }}>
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
        <p className="abertura-nome" ref={nome} style={{ transform: movimento?.nome }}>
          <span>Oscila</span>
        </p>
      </div>
    </div>
  )
}
