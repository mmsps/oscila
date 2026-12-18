import { useEffect, useState } from 'react'

// Tela cheia e trava na horizontal. Muitos aparelhos não deixam travar (o iPhone, por exemplo):
// nesse caso o app mostra um aviso para girar o celular.

type OrientacaoComTrava = ScreenOrientation & {
  lock?: (orientacao: 'landscape') => Promise<void>
  unlock?: () => void
}

/** Pede tela cheia e tenta travar na horizontal. Chame dentro de um toque ou clique. */
export async function abrirNaHorizontal(): Promise<boolean> {
  try {
    if (document.fullscreenEnabled && !document.fullscreenElement) {
      await document.documentElement.requestFullscreen({ navigationUI: 'hide' })
    }
  } catch {
    // Sem tela cheia: seguimos com a página normal.
  }
  try {
    const orientacao = screen.orientation as OrientacaoComTrava | undefined
    if (!orientacao?.lock) return false
    await orientacao.lock('landscape')
    return true
  } catch {
    return false
  }
}

export function sairDaTelaCheia() {
  try {
    ;(screen.orientation as OrientacaoComTrava | undefined)?.unlock?.()
  } catch {
    // nada a desfazer
  }
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
}

/** Verdadeiro enquanto a tela estiver na vertical. */
export function useNaVertical() {
  const consulta = '(orientation: portrait)'
  const [naVertical, setNaVertical] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.(consulta).matches === true,
  )
  useEffect(() => {
    const mq = window.matchMedia?.(consulta)
    if (!mq) return
    const aoMudar = () => setNaVertical(mq.matches)
    aoMudar()
    mq.addEventListener('change', aoMudar)
    return () => mq.removeEventListener('change', aoMudar)
  }, [])
  return naVertical
}

/** Verdadeiro enquanto o app estiver em tela cheia. */
export function useEmTelaCheia() {
  const [emTelaCheia, setEmTelaCheia] = useState(
    () => typeof document !== 'undefined' && !!document.fullscreenElement,
  )
  useEffect(() => {
    const aoMudar = () => setEmTelaCheia(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', aoMudar)
    return () => document.removeEventListener('fullscreenchange', aoMudar)
  }, [])
  return emTelaCheia
}
