import { useEffect } from 'react'

// Mantém a tela acesa enquanto `ativo` for verdadeiro, quando o navegador permitir (Screen Wake Lock API).
// O navegador solta a trava quando a pessoa troca de aba ou bloqueia o celular; ao voltar, pedimos de novo.
export function useTelaAcesa(ativo: boolean) {
  useEffect(() => {
    if (!ativo || typeof navigator === 'undefined' || !('wakeLock' in navigator)) return

    let trava: WakeLockSentinel | null = null
    let encerrado = false

    async function pedir() {
      try {
        const nova = await navigator.wakeLock.request('screen')
        if (encerrado) nova.release().catch(() => {})
        else trava = nova
      } catch {
        // Sem permissão ou sem bateria suficiente: segue sem manter a tela acesa.
      }
    }

    function aoVoltar() {
      if (document.visibilityState === 'visible') pedir()
    }

    pedir()
    document.addEventListener('visibilitychange', aoVoltar)
    return () => {
      encerrado = true
      document.removeEventListener('visibilitychange', aoVoltar)
      trava?.release().catch(() => {})
    }
  }, [ativo])
}
