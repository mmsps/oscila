// Salva o gráfico aberto como imagem PNG ou como PDF. Tudo no aparelho, sem servidor.
import { criarPdf } from './pdf'

const PROPRIEDADES = ['fill', 'stroke', 'stroke-width', 'font-family', 'font-weight'] as const

// Copia para o próprio SVG os estilos que vêm do CSS, para que ele seja desenhado igual fora da página.
function svgIndependente(svg: SVGSVGElement, largura: number, altura: number) {
  const copia = svg.cloneNode(true) as SVGSVGElement
  const originais = [svg, ...svg.querySelectorAll('*')]
  const copias = [copia, ...copia.querySelectorAll('*')]
  originais.forEach((el, i) => {
    const estilo = getComputedStyle(el)
    const alvo = copias[i] as SVGElement
    for (const p of PROPRIEDADES) alvo.style.setProperty(p, estilo.getPropertyValue(p))
  })
  copia.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  copia.setAttribute('width', String(largura))
  copia.setAttribute('height', String(altura))
  return new XMLSerializer().serializeToString(copia)
}

async function carregarImagem(svgTexto: string) {
  const url = URL.createObjectURL(new Blob([svgTexto], { type: 'image/svg+xml' }))
  try {
    const imagem = new Image()
    imagem.src = url
    await imagem.decode()
    return imagem
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** Desenha o gráfico num canvas de fundo branco. Com título, acrescenta o nome em cima e "Oscila" embaixo. */
async function desenhar(svg: SVGSVGElement, largura: number, titulo?: string) {
  const caixa = svg.viewBox.baseVal
  const alturaGrafico = Math.round((largura * caixa.height) / caixa.width)
  const margem = titulo ? Math.round(largura * 0.04) : 0
  const topo = titulo ? Math.round(largura * 0.07) : 0
  const rodape = titulo ? Math.round(largura * 0.04) : 0
  const imagem = await carregarImagem(svgIndependente(svg, largura, alturaGrafico))

  const canvas = document.createElement('canvas')
  canvas.width = largura + 2 * margem
  canvas.height = alturaGrafico + topo + rodape + margem
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(imagem, margem, topo, largura, alturaGrafico)

  if (titulo) {
    const fonte = getComputedStyle(document.body).fontFamily
    ctx.textBaseline = 'alphabetic'
    ctx.fillStyle = '#2b313b'
    ctx.font = `500 ${Math.round(largura * 0.03)}px ${fonte}`
    ctx.fillText(titulo, margem, Math.round(topo * 0.7))
    ctx.fillStyle = '#9a9ea8'
    ctx.font = `${Math.round(largura * 0.014)}px ${fonte}`
    ctx.textAlign = 'right'
    ctx.fillText('Oscila', canvas.width - margem, canvas.height - Math.round(margem * 0.6))
  }
  return canvas
}

function paraBlob(canvas: HTMLCanvasElement, tipo: string, qualidade?: number) {
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Falha ao gerar a imagem'))), tipo, qualidade),
  )
}

function baixar(blob: Blob, nome: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = nome
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

export async function salvarPng(svg: SVGSVGElement, titulo: string, nomeDoArquivo: string) {
  // 2000 px de largura: nítido no celular e leve o bastante para o WhatsApp.
  const canvas = await desenhar(svg, 2000, titulo)
  baixar(await paraBlob(canvas, 'image/png'), `${nomeDoArquivo}.png`)
}

export async function salvarPdf(svg: SVGSVGElement, titulo: string, nomeDoArquivo: string) {
  // A fonte padrão do PDF só tem letras latinas. Em chinês ou japonês, o título vai desenhado na imagem.
  const tituloLatino = [...titulo].every((c) => c.codePointAt(0)! <= 0xff)
  const canvas = await desenhar(svg, 2400, tituloLatino ? undefined : titulo)
  const jpeg = new Uint8Array(await (await paraBlob(canvas, 'image/jpeg', 0.92)).arrayBuffer())
  const pdf = criarPdf({
    titulo: tituloLatino ? titulo : '',
    rodape: tituloLatino ? 'Oscila' : '',
    jpeg,
    larguraImagem: canvas.width,
    alturaImagem: canvas.height,
  })
  baixar(new Blob([pdf as BlobPart], { type: 'application/pdf' }), `${nomeDoArquivo}.pdf`)
}
