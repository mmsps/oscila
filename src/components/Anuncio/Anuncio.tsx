import { useEffect, useRef } from 'react'
import { useTextos } from '../../content/interface'
import { anuncios, carregarAdSense, soExemplo, temAnuncio, type LugarDeAnuncio } from '../../lib/anuncios'

export default function Anuncio({ lugar }: { lugar: LugarDeAnuncio }) {
  const t = useTextos()
  const pedido = useRef(false)
  const ligado = temAnuncio(lugar)

  useEffect(() => {
    // Cada espaço pede o anúncio uma vez só; sem internet, nem tenta.
    if (!ligado || soExemplo || pedido.current || !navigator.onLine) return
    pedido.current = true
    carregarAdSense()
    const janela = window as { adsbygoogle?: unknown[] }
    ;(janela.adsbygoogle ??= []).push({})
  }, [ligado])

  if (!ligado) return null

  return (
    <aside className="anuncio" aria-label={t.anuncio}>
      <span className="anuncio-rotulo">{t.anuncio}</span>
      {soExemplo ? (
        <div className="anuncio-exemplo" />
      ) : (
        <ins
          className="adsbygoogle"
          data-ad-client={anuncios.cliente}
          data-ad-slot={anuncios.blocos[lugar]}
          data-ad-format="horizontal"
          data-full-width-responsive="false"
        />
      )}
    </aside>
  )
}
