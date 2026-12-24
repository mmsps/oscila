// Anúncios do Google AdSense. Ficam DESLIGADOS enquanto "cliente" estiver vazio: nada aparece e nada do Google é carregado.
// Antes de ligar, siga a lista "Anúncios" do ROTEIRO.md: a política de privacidade e o Play Console precisam mudar junto.
export const anuncios = {
  cliente: '', // código da conta, no formato ca-pub-0000000000000000
  // Código do bloco de cada lugar. Só nestes dois: nunca na consagração, no treino nem no gráfico aberto,
  // onde a pessoa está concentrada.
  blocos: { graficos: '', sobre: '' },
}

export type LugarDeAnuncio = keyof typeof anuncios.blocos

/** Mostra uma caixa no lugar do anúncio, só para ver o espaço: VITE_ANUNCIOS=exemplo npm run dev */
export const soExemplo = import.meta.env.VITE_ANUNCIOS === 'exemplo'

export function temAnuncio(lugar: LugarDeAnuncio) {
  return soExemplo || !!(anuncios.cliente && anuncios.blocos[lugar])
}

/** Carrega o AdSense uma vez só, quando o primeiro anúncio vai aparecer. */
export function carregarAdSense() {
  if (document.getElementById('adsense')) return
  const script = document.createElement('script')
  script.id = 'adsense'
  script.async = true
  script.crossOrigin = 'anonymous'
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${anuncios.cliente}`
  document.head.append(script)
}
