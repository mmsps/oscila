// Desenha os gráficos circulares de src/content/graficos-circulares.json como SVG.
// Usado pelo app (em qualquer língua) e por scripts/desenhar-graficos.mjs.
//
// Ângulos em graus, no sentido horário, a partir do topo (0 = 12 horas, 90 = 3 horas).
// Raios na escala de uma tela de 1000 x 1000 com o centro em (500, 500).

export type SetorCircular = { t?: string; c?: string; p?: number; tamanho?: number; corTexto?: string }
export type TextoCurvo = { t: string; g: number; r?: number; tamanho?: number; cor?: string; arco?: number }
export type AnelCircular = {
  r0: number
  r1: number
  inicio?: number
  fim?: number
  cor?: string
  corTexto?: string
  modo?: 'radial' | 'tangencial' | 'curvo'
  alinhar?: 'borda' | 'meio'
  tamanho?: number
  tamanhoMaximo?: number
  quebrarEm?: number | 'auto'
  semDivisorias?: boolean
  negrito?: boolean
  setores?: SetorCircular[]
  titulo?: { t: string; altura: number; tamanho?: number; g?: number; cor?: string }
  textosCurvos?: TextoCurvo[]
}
export type GraficoCircular = {
  id: string
  titulo: string
  descricao?: string
  fonte?: string
  inicio?: number
  fim?: number
  miolo?: number
  linha?: string
  larguraDaLinha?: number
  borda?: { r: number; largura: number; cor?: string }
  aneis: AnelCircular[]
  // Centro com o sim (verde, à esquerda) e o não (vermelho, à direita), como no gráfico de localização.
  centroSimNao?: { sim: string; nao: string }
}

export type OpcoesDoDesenho = {
  // Para textos traduzidos: diminui a letra (e quebra linhas) quando o texto não cabe no tamanho combinado.
  ajustar?: boolean
}

const CX = 500
const CY = 500
const FONTE = 'Arial, Helvetica, sans-serif'
const LARGURA_LETRA = 0.53 // largura média de uma letra latina, em proporção ao tamanho da fonte
const ENTRELINHA = 1.15

type Ponto = [number, number]
type Linhas = string[]

const arred = (n: number) => Math.round(n * 100) / 100
const rad = (g: number) => (g * Math.PI) / 180

function ponto(r: number, g: number): Ponto {
  return [arred(CX + r * Math.sin(rad(g))), arred(CY - r * Math.cos(rad(g)))]
}

const escapar = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Letras chinesas, japonesas e coreanas ocupam um quadrado inteiro.
const LARGA = /[\u2e80-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uffef]/

/** Largura de um texto em "em" (múltiplos do tamanho da fonte). */
export function larguraEmEm(texto: string) {
  let soma = 0
  for (const c of texto) soma += LARGA.test(c) ? 1 : LARGURA_LETRA
  return soma
}

function corEscura(hex: string | undefined) {
  if (!hex || !hex.startsWith('#') || hex.length !== 7) return false
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const linear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b) < 0.18
}

// Arco de r, de g0 a g1 no sentido horário. Começa com M quando novo for verdadeiro.
function arco(r: number, g0: number, g1: number, novo = true) {
  const passos = Math.ceil((g1 - g0) / 179.9)
  let d = novo ? `M${ponto(r, g0).join(' ')}` : `L${ponto(r, g0).join(' ')}`
  for (let i = 1; i <= passos; i++) {
    const g = g0 + ((g1 - g0) * i) / passos
    d += ` A${r} ${r} 0 0 1 ${ponto(r, g).join(' ')}`
  }
  return d
}

function arcoAoContrario(r: number, g1: number, g0: number) {
  const passos = Math.ceil((g1 - g0) / 179.9)
  let d = `L${ponto(r, g1).join(' ')}`
  for (let i = 1; i <= passos; i++) {
    const g = g1 - ((g1 - g0) * i) / passos
    d += ` A${r} ${r} 0 0 0 ${ponto(r, g).join(' ')}`
  }
  return d
}

function fatia(r0: number, r1: number, g0: number, g1: number) {
  if (g1 - g0 >= 359.99) return `${arco(r1, g0, g0 + 360)} Z ${arco(r0, g0, g0 + 360)} Z`
  if (r0 <= 0) return `M${CX} ${CY} ${arco(r1, g0, g1, false)} Z`
  return `${arco(r1, g0, g1)} ${arcoAoContrario(r0, g1, g0)} Z`
}

const normalizar = (g: number) => ((g % 360) + 360) % 360

/**
 * Divide o texto nas quebras de linha dele e, se pedido, quebra também as linhas mais largas que
 * "limite" (em em). Quebra entre palavras; em chinês e japonês, que não usam espaços, entre letras.
 */
export function linhasDe(texto: string, limite?: number): Linhas {
  const linhas = texto.split('\n')
  if (!limite) return linhas
  return linhas.flatMap((linha) => {
    const semEspacos = !linha.includes(' ') && LARGA.test(linha)
    const pedacos = semEspacos ? [...linha] : linha.split(' ')
    const juntar = semEspacos ? '' : ' '
    const partes: string[] = []
    let atual = ''
    for (const pedaco of pedacos) {
      const tentativa = atual ? atual + juntar + pedaco : pedaco
      if (atual && larguraEmEm(tentativa) > limite) {
        partes.push(atual)
        atual = pedaco
      } else atual = tentativa
    }
    return [...partes, atual]
  })
}

const maisLarga = (linhas: Linhas) => Math.max(...linhas.map(larguraEmEm))

type Medidas = { r0: number; r1: number; abertura: number; alinhar?: 'borda' | 'meio'; maximo?: number }

// Maior letra que cabe num texto ao longo do raio, com estas linhas.
function tamanhoRadial(linhas: Linhas, { r0, r1, abertura, alinhar, maximo = 30 }: Medidas) {
  const espessura = r1 - r0
  const folga = Math.min(14, espessura * 0.06 + 4)
  const raioDoTexto = alinhar === 'meio' ? (r0 + r1) / 2 : r0 + espessura * 0.45
  const largura = rad(abertura) * raioDoTexto
  return Math.min(maximo, (espessura - 2 * folga) / maisLarga(linhas), (largura * 0.88) / (linhas.length * ENTRELINHA))
}

// Maior letra que cabe num texto atravessado no raio, com estas linhas.
function tamanhoTangencial(linhas: Linhas, { r0, r1, abertura, maximo = 30 }: Medidas) {
  const espessura = r1 - r0
  const largura = rad(abertura) * ((r0 + r1) / 2)
  return Math.min(maximo, (largura * 0.86) / maisLarga(linhas), (espessura * 0.84) / (linhas.length * ENTRELINHA))
}

// Testa vários limites de largura por linha e fica com o que deixa a letra maior.
function melhorQuebra(texto: string, medir: (linhas: Linhas) => number) {
  let melhor = { linhas: texto.split('\n'), t: medir(texto.split('\n')) }
  const maior = maisLarga(melhor.linhas)
  for (let limite = 6 * LARGURA_LETRA; limite < maior; limite += LARGURA_LETRA) {
    const linhas = linhasDe(texto, limite)
    const t = medir(linhas)
    if (t > melhor.t) melhor = { linhas, t }
  }
  return melhor
}

function blocoDeLinhas(linhas: Linhas, rho: number, g: number, rotacao: number, ancora: string, tamanho: number, cor: string) {
  const [bx, by] = [CX + rho * Math.sin(rad(g)), CY - rho * Math.cos(rad(g))]
  const r = rad(rotacao)
  const abaixo = [-Math.sin(r), Math.cos(r)] // direção "para baixo" do texto girado
  const passo = tamanho * ENTRELINHA
  return linhas
    .map((linha, k) => {
      const desloc = (k - (linhas.length - 1) / 2) * passo + tamanho * 0.35
      const x = arred(bx + abaixo[0] * desloc)
      const y = arred(by + abaixo[1] * desloc)
      return `<text x="${x}" y="${y}" transform="rotate(${arred(rotacao)} ${x} ${y})" text-anchor="${ancora}" font-size="${arred(tamanho)}" fill="${cor}">${escapar(linha)}</text>`
    })
    .join('\n')
}

export function desenharCircular(grafico: GraficoCircular, { ajustar = false }: OpcoesDoDesenho = {}) {
  let contadorDeCaminhos = 0
  // Texto curvo sobre um círculo de raio r, centrado no ângulo gc, sentido horário (topo das letras para fora).
  // "arco" é o espaço disponível, em graus: com ajustar, a letra diminui para o texto caber nele.
  const textoCurvo = (texto: string, r: number, gc: number, tamanho: number, cor: string, arcoDisponivel: number, negrito?: boolean) => {
    const t = ajustar ? Math.min(tamanho, (rad(arcoDisponivel) * r * 0.92) / larguraEmEm(texto)) : tamanho
    const id = `${grafico.id}-curva${++contadorDeCaminhos}`
    const d = arco(r - t * 0.35, gc - 180, gc + 180)
    return (
      `<path id="${id}" d="${d}" fill="none"/>` +
      `<text font-size="${arred(t)}" fill="${cor}"${negrito ? ' font-weight="bold"' : ''}>` +
      `<textPath href="#${id}" startOffset="50%" text-anchor="middle">${escapar(texto)}</textPath></text>`
    )
  }

  const inicio = grafico.inicio ?? 0
  const fim = grafico.fim ?? inicio + 360
  const completo = fim - inicio >= 359.99
  const linha = grafico.linha ?? '#000000'
  const larguraDaLinha = grafico.larguraDaLinha ?? 1.2
  const fundos: string[] = []
  const tracos: string[] = []
  const textos: string[] = []

  for (const anel of grafico.aneis) {
    const a0 = anel.inicio ?? inicio
    const a1 = anel.fim ?? fim
    const anelCompleto = a1 - a0 >= 359.99
    const { r0, r1 } = anel
    const titulo = anel.titulo
    const topo = titulo ? r1 - titulo.altura : r1 // parte do anel que fica para os setores
    const setores = anel.setores ?? [{}]
    const pesos = setores.map((s) => s.p ?? 1)
    const soma = pesos.reduce((a, b) => a + b, 0)
    const corDoAnel = anel.cor ?? '#ffffff'
    const alinhar = anel.alinhar ?? 'borda'
    const modo = anel.modo ?? 'radial'

    if (anel.cor) fundos.push(`<path d="${fatia(r0, r1, a0, a1)}" fill="${anel.cor}"/>`)

    let g = a0
    setores.forEach((setor, i) => {
      const abertura = ((a1 - a0) * pesos[i]) / soma
      const g0 = g
      const g1 = g + abertura
      g = g1
      const fundo = setor.c ?? corDoAnel
      if (setor.c) fundos.push(`<path d="${fatia(r0, r1, g0, g1)}" fill="${setor.c}"/>`)
      // Divisória no começo do setor (a primeira só quando o anel fecha o círculo).
      if (!anel.semDivisorias && (i > 0 || anelCompleto)) {
        tracos.push(`<path d="M${ponto(r0, g0).join(' ')} L${ponto(topo, g0).join(' ')}"/>`)
      }
      if (!setor.t) return
      const cor = setor.corTexto ?? anel.corTexto ?? (corEscura(fundo) ? '#ffffff' : '#000000')
      const gc = (g0 + g1) / 2
      const combinado = setor.tamanho ?? anel.tamanho

      if (modo === 'curvo') {
        const t = combinado ?? Math.min(36, (topo - r0) * 0.55)
        textos.push(textoCurvo(setor.t, (r0 + topo) / 2, gc, t, cor, abertura, anel.negrito))
        return
      }

      const medidas: Medidas = { r0, r1: topo, abertura, alinhar, maximo: anel.tamanhoMaximo }
      const medir = (l: Linhas) => (modo === 'tangencial' ? tamanhoTangencial(l, medidas) : tamanhoRadial(l, medidas))
      let linhas = anel.quebrarEm === 'auto' ? melhorQuebra(setor.t, medir).linhas : linhasDe(setor.t, anel.quebrarEm)
      let t = combinado ?? medir(linhas)
      if (ajustar && combinado !== undefined && medir(linhas) < combinado) {
        // O texto traduzido não cabe no tamanho combinado: quebra em mais linhas e, se precisar, diminui a letra.
        const quebra = melhorQuebra(setor.t, medir)
        linhas = quebra.linhas
        t = Math.min(combinado, quebra.t)
      }

      if (modo === 'tangencial') {
        textos.push(blocoDeLinhas(linhas, (r0 + topo) / 2, gc, gc, 'middle', t, cor))
      } else {
        // Ao longo do raio, sem ficar de cabeça para baixo. À direita, o texto lê do centro para fora.
        const espessura = topo - r0
        const folga = Math.min(14, espessura * 0.06 + 4)
        const n = normalizar(gc)
        const paraFora = n > 0 && n <= 180
        const rotacao = paraFora ? n - 90 : n + 90
        const ancora = alinhar === 'meio' ? 'middle' : paraFora ? 'end' : 'start'
        const rho = alinhar === 'meio' ? (r0 + topo) / 2 : topo - folga
        textos.push(blocoDeLinhas(linhas, rho, gc, rotacao, ancora, t, cor))
      }
    })

    if (titulo) {
      const cor = titulo.cor ?? anel.corTexto ?? (corEscura(corDoAnel) ? '#ffffff' : '#000000')
      const tamanho = titulo.tamanho ?? titulo.altura * 0.62
      textos.push(textoCurvo(titulo.t, r1 - titulo.altura / 2, titulo.g ?? (a0 + a1) / 2, tamanho, cor, a1 - a0))
    }
    const curvos = anel.textosCurvos ?? []
    for (const extra of curvos) {
      const cor = extra.cor ?? anel.corTexto ?? (corEscura(corDoAnel) ? '#ffffff' : '#000000')
      const tamanho = extra.tamanho ?? (r1 - r0) * 0.55
      textos.push(textoCurvo(extra.t, extra.r ?? (r0 + r1) / 2, extra.g, tamanho, cor, extra.arco ?? (a1 - a0) / curvos.length))
    }

    // Contorno do anel.
    if (anelCompleto) {
      tracos.push(`<path d="${arco(r1, a0, a0 + 360)}"/>`)
      if (r0 > 0) tracos.push(`<path d="${arco(r0, a0, a0 + 360)}"/>`)
    } else {
      tracos.push(`<path d="${fatia(r0, r1, a0, a1)}"/>`)
    }
  }

  // Miolo, onde o pêndulo fica parado.
  const miolo = grafico.miolo ?? 50
  const mioloSvg = completo
    ? `<circle cx="${CX}" cy="${CY}" r="${miolo}" fill="#ffffff" stroke="${linha}" stroke-width="${larguraDaLinha}"/>`
    : `<path d="${fatia(0, miolo, inicio, fim)}" fill="#ffffff" stroke="none"/><path d="${arco(miolo, inicio, fim)}" fill="none" stroke="${linha}" stroke-width="${larguraDaLinha}"/>`

  let centro = ''
  if (grafico.centroSimNao) {
    const r = miolo - 2
    const texto = `${grafico.centroSimNao.sim} ${grafico.centroSimNao.nao}`
    const t = Math.min(19, (r * 1.7) / larguraEmEm(texto))
    centro =
      `<path d="M${CX} ${CY - r} A${r} ${r} 0 0 0 ${CX} ${CY + r}" fill="none" stroke="#1db31d" stroke-width="5"/>` +
      `<path d="M${CX} ${CY - r} A${r} ${r} 0 0 1 ${CX} ${CY + r}" fill="none" stroke="#e01b1b" stroke-width="5"/>` +
      `<text x="${CX}" y="${arred(CY + t * 0.35)}" text-anchor="middle" font-size="${arred(t)}">${escapar(texto)}</text>`
  }

  let borda = ''
  if (grafico.borda) {
    const { r, largura, cor } = grafico.borda
    borda = `<path d="${arco(r, inicio, fim)}" fill="none" stroke="${cor ?? '#000000'}" stroke-width="${largura}"/>`
  }

  // Área visível: o círculo inteiro, ou só a parte que o leque ocupa.
  const rMax = Math.max(...grafico.aneis.map((a) => a.r1), grafico.borda ? grafico.borda.r + grafico.borda.largura / 2 : 0)
  let caixa = [CX - rMax, CY - rMax, CX + rMax, CY + rMax]
  if (!completo) {
    const pts: Ponto[] = [[CX, CY]]
    for (let g = inicio; g <= fim; g += 1) pts.push(ponto(rMax, g))
    pts.push(ponto(rMax, fim))
    caixa = [
      Math.min(...pts.map((p) => p[0])),
      Math.min(...pts.map((p) => p[1])),
      Math.max(...pts.map((p) => p[0])),
      Math.max(...pts.map((p) => p[1])),
    ]
    caixa[3] = Math.max(caixa[3], CY + miolo)
  }
  const margem = 10
  const [x0, y0, x1, y1] = [caixa[0] - margem, caixa[1] - margem, caixa[2] + margem, caixa[3] + margem].map(Math.round)

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" class="grafico" viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" width="${x1 - x0}" height="${y1 - y0}" font-family="${FONTE}">`,
    `<title>${escapar(grafico.titulo)}</title>`,
    `<desc>Centro do gráfico em (${CX}, ${CY}). Ângulos no sentido horário a partir do topo: de ${inicio} a ${fim} graus.</desc>`,
    `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#ffffff"/>`,
    `<g fill-rule="evenodd">${fundos.join('\n')}</g>`,
    `<g fill="none" stroke="${linha}" stroke-width="${larguraDaLinha}">${tracos.join('\n')}</g>`,
    `<g>${textos.join('\n')}</g>`,
    borda,
    mioloSvg,
    centro,
    `</svg>`,
  ].join('\n')
}
