import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import {
  VISTA_INTEIRA,
  ampliada,
  ampliarEmVolta,
  ampliarNoPonto,
  arrastar,
  distanciaEntre,
  meioEntre,
  pinca,
  soltar,
  transformacao,
  type Ponto,
  type Vista,
} from '../../lib/zoom'
import { useTextos } from '../../content/interface'

// Um toque sem arrastar mais do que isto (em pixels) conta como toque.
const MOVIMENTO_DE_TOQUE = 10

type Gesto =
  | { tipo: 'um-dedo'; inicio: Vista; origem: Ponto; moveu: boolean }
  | { tipo: 'pinca'; inicio: Vista; meio: Ponto; distancia: number }

/**
 * Área com zoom para o gráfico aberto. Um toque amplia no ponto tocado; com o gráfico ampliado,
 * um dedo arrasta; a pinça aproxima ou afasta até voltar ao gráfico inteiro. O gráfico nunca gira.
 */
export default function Zoom({ children }: { children: ReactNode }) {
  const t = useTextos()
  const area = useRef<HTMLDivElement>(null)
  const [vista, setVista] = useState<Vista>(VISTA_INTEIRA)
  const [animar, setAnimar] = useState(false)
  const vistaAtual = useRef(vista)
  const dedos = useRef(new Map<number, Ponto>())
  const gesto = useRef<Gesto | null>(null)

  const mudar = (v: Vista, comAnimacao = false) => {
    vistaAtual.current = v
    setAnimar(comAnimacao)
    setVista(v)
  }

  const medidas = () => {
    const r = area.current!.getBoundingClientRect()
    return { largura: r.width, altura: r.height, esquerda: r.left, topo: r.top }
  }

  const posicao = (e: { clientX: number; clientY: number }): Ponto => {
    const { esquerda, topo } = medidas()
    return { x: e.clientX - esquerda, y: e.clientY - topo }
  }

  // Ao girar o celular ou mudar o tamanho da janela, a área muda: volta ao gráfico inteiro.
  useEffect(() => {
    const voltar = () => mudar(VISTA_INTEIRA)
    window.addEventListener('resize', voltar)
    return () => window.removeEventListener('resize', voltar)
  }, [])

  // Roda do mouse ou trackpad, no computador. Precisa de passive: false para não rolar a página.
  useEffect(() => {
    const el = area.current
    if (!el) return
    const aoRolar = (e: WheelEvent) => {
      e.preventDefault()
      const { largura, altura } = medidas()
      mudar(ampliarEmVolta(vistaAtual.current, posicao(e), Math.exp(-e.deltaY * 0.0015), largura, altura))
    }
    el.addEventListener('wheel', aoRolar, { passive: false })
    return () => el.removeEventListener('wheel', aoRolar)
  }, [])

  function comecarComUmDedo(origem: Ponto, moveu: boolean) {
    gesto.current = { tipo: 'um-dedo', inicio: vistaAtual.current, origem, moveu }
  }

  function comecarPinca() {
    const [a, b] = [...dedos.current.values()]
    gesto.current = { tipo: 'pinca', inicio: vistaAtual.current, meio: meioEntre(a, b), distancia: distanciaEntre(a, b) }
  }

  function aoEncostar(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    dedos.current.set(e.pointerId, posicao(e))
    if (dedos.current.size === 1) comecarComUmDedo(posicao(e), false)
    else if (dedos.current.size === 2) comecarPinca()
  }

  function aoMover(e: PointerEvent<HTMLDivElement>) {
    if (!dedos.current.has(e.pointerId)) return
    dedos.current.set(e.pointerId, posicao(e))
    const g = gesto.current
    if (!g) return
    const { largura, altura } = medidas()
    if (g.tipo === 'pinca' && dedos.current.size >= 2) {
      const [a, b] = [...dedos.current.values()]
      mudar(pinca(g.inicio, g.meio, g.distancia, meioEntre(a, b), distanciaEntre(a, b), largura, altura))
    } else if (g.tipo === 'um-dedo') {
      const p = posicao(e)
      const dx = p.x - g.origem.x
      const dy = p.y - g.origem.y
      if (!g.moveu && Math.hypot(dx, dy) > MOVIMENTO_DE_TOQUE) g.moveu = true
      if (g.moveu && ampliada(g.inicio)) mudar(arrastar(g.inicio, dx, dy, largura, altura))
    }
  }

  function aoSoltar(e: PointerEvent<HTMLDivElement>) {
    if (!dedos.current.delete(e.pointerId)) return
    const g = gesto.current
    if (g?.tipo === 'pinca') {
      if (dedos.current.size === 1) {
        // Sobrou um dedo: ele continua arrastando, mas ao soltar não conta como toque.
        comecarComUmDedo([...dedos.current.values()][0], true)
      } else if (dedos.current.size === 0) {
        gesto.current = null
        mudar(soltar(vistaAtual.current), true)
      }
      return
    }
    if (dedos.current.size > 0) return
    gesto.current = null
    // Um toque com o gráfico inteiro amplia no ponto tocado. Ampliado, um toque não muda nada.
    if (g?.tipo === 'um-dedo' && !g.moveu && e.type === 'pointerup' && !ampliada(vistaAtual.current)) {
      const { largura, altura } = medidas()
      mudar(ampliarNoPonto(vistaAtual.current, posicao(e), largura, altura), true)
    }
  }

  return (
    <div className="zoom">
      <div
        ref={area}
        className="zoom-area"
        onPointerDown={aoEncostar}
        onPointerMove={aoMover}
        onPointerUp={aoSoltar}
        onPointerCancel={aoSoltar}
      >
        <div className={animar ? 'zoom-conteudo animado' : 'zoom-conteudo'} style={{ transform: transformacao(vista) }}>
          {children}
        </div>
      </div>
      {ampliada(vista) && (
        <button type="button" className="botao-discreto zoom-voltar" onClick={() => mudar(VISTA_INTEIRA, true)}>
          {t.grafico.verInteiro}
        </button>
      )}
    </div>
  )
}
