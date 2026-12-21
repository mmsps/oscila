// Desenha os gráficos circulares de src/content/graficos-circulares.json como SVG em src/content/graficos-circulares/,
// em português, inglês e espanhol.
// Uso: node scripts/desenhar-graficos.mjs
//
// Ângulos em graus, no sentido horário, a partir do topo (0 = 12 horas, 90 = 3 horas).
// Raios na escala de uma tela de 1000 x 1000 com o centro em (500, 500).

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const CX = 500
const CY = 500
const FONTE = 'Arial, Helvetica, sans-serif'
const LARGURA_LETRA = 0.53 // largura média de uma letra, em proporção ao tamanho da fonte
const ENTRELINHA = 1.15

const arred = (n) => Math.round(n * 100) / 100
const rad = (g) => (g * Math.PI) / 180

function ponto(r, g) {
  return [arred(CX + r * Math.sin(rad(g))), arred(CY - r * Math.cos(rad(g)))]
}

const escapar = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function corEscura(hex) {
  if (!hex || !hex.startsWith('#') || hex.length !== 7) return false
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const linear = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b) < 0.18
}

// Arco de r, de g0 a g1 no sentido horário. Começa com M quando novo for verdadeiro.
function arco(r, g0, g1, novo = true) {
  const passos = Math.ceil((g1 - g0) / 179.9)
  let d = novo ? `M${ponto(r, g0).join(' ')}` : `L${ponto(r, g0).join(' ')}`
  for (let i = 1; i <= passos; i++) {
    const g = g0 + ((g1 - g0) * i) / passos
    d += ` A${r} ${r} 0 0 1 ${ponto(r, g).join(' ')}`
  }
  return d
}

function arcoAoContrario(r, g1, g0) {
  const passos = Math.ceil((g1 - g0) / 179.9)
  let d = `L${ponto(r, g1).join(' ')}`
  for (let i = 1; i <= passos; i++) {
    const g = g1 - ((g1 - g0) * i) / passos
    d += ` A${r} ${r} 0 0 0 ${ponto(r, g).join(' ')}`
  }
  return d
}

function fatia(r0, r1, g0, g1) {
  if (g1 - g0 >= 359.99) return `${arco(r1, g0, g0 + 360)} Z ${arco(r0, g0, g0 + 360)} Z`
  if (r0 <= 0) return `M${CX} ${CY} ${arco(r1, g0, g1, false)} Z`
  return `${arco(r1, g0, g1)} ${arcoAoContrario(r0, g1, g0)} Z`
}

const normalizar = (g) => ((g % 360) + 360) % 360

// Divide o texto nas quebras de linha dele e, se pedido, quebra também as linhas com mais de "limite" letras.
function linhasDe(texto, limite) {
  const linhas = texto.split('\n')
  if (!limite) return linhas
  return linhas.flatMap((linha) => {
    const partes = []
    let atual = ''
    for (const palavra of linha.split(' ')) {
      if (atual && (atual + ' ' + palavra).length > limite) {
        partes.push(atual)
        atual = palavra
      } else atual = atual ? `${atual} ${palavra}` : palavra
    }
    return [...partes, atual]
  })
}

function maiorLinha(linhas) {
  return Math.max(...linhas.map((l) => l.length))
}

// Maior letra que cabe num texto ao longo do raio, com estas linhas.
function tamanhoRadial({ linhas, r0, r1, abertura, alinhar, maximo = 30 }) {
  const espessura = r1 - r0
  const folga = Math.min(14, espessura * 0.06 + 4)
  const raioDoTexto = alinhar === 'meio' ? (r0 + r1) / 2 : r0 + espessura * 0.45
  const largura = rad(abertura) * raioDoTexto
  return Math.min(maximo, (espessura - 2 * folga) / (maiorLinha(linhas) * LARGURA_LETRA), (largura * 0.88) / (linhas.length * ENTRELINHA))
}

// Para quebrar as linhas em "auto": testa vários limites de letras por linha e fica com o que deixa a letra maior.
function melhorQuebra(texto, medidas) {
  const maior = maiorLinha(texto.split('\n'))
  let melhor = { linhas: texto.split('\n'), t: 0 }
  for (let limite = 6; limite <= maior; limite++) {
    const linhas = linhasDe(texto, limite)
    const t = tamanhoRadial({ linhas, ...medidas })
    if (t > melhor.t) melhor = { linhas, t }
  }
  return melhor.linhas
}

// Texto ao longo do raio, sem ficar de cabeça para baixo. "borda": encostado na borda de fora; "meio": no meio do anel.
function textoRadial({ linhas, r0, r1, gc, abertura, tamanho, alinhar, cor, maximo }) {
  const espessura = r1 - r0
  const folga = Math.min(14, espessura * 0.06 + 4)
  const t = tamanho ?? tamanhoRadial({ linhas, r0, r1, abertura, alinhar, maximo })
  const g = normalizar(gc)
  const paraFora = g > 0 && g <= 180 // à direita, o texto lê do centro para fora
  const rotacao = paraFora ? g - 90 : g + 90
  const ancora = alinhar === 'meio' ? 'middle' : paraFora ? 'end' : 'start'
  const rho = alinhar === 'meio' ? (r0 + r1) / 2 : r1 - folga
  return blocoDeLinhas({ linhas, rho, g: gc, rotacao, ancora, tamanho: t, cor })
}

// Texto atravessado no raio (ao longo do arco), com o topo das letras para fora, como no gráfico original.
function textoTangencial({ linhas, r0, r1, gc, abertura, tamanho, cor }) {
  const espessura = r1 - r0
  const rho = (r0 + r1) / 2
  const largura = rad(abertura) * rho
  const t =
    tamanho ??
    Math.min(30, (largura * 0.86) / (maiorLinha(linhas) * LARGURA_LETRA), (espessura * 0.84) / (linhas.length * ENTRELINHA))
  return blocoDeLinhas({ linhas, rho, g: gc, rotacao: gc, ancora: 'middle', tamanho: t, cor })
}

function blocoDeLinhas({ linhas, rho, g, rotacao, ancora, tamanho, cor }) {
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

let contadorDeCaminhos = 0
let prefixo = '' // ids únicos por gráfico, porque a lista mostra vários SVGs na mesma página
// Texto curvo sobre um círculo de raio r, centrado no ângulo gc, sentido horário (topo das letras para fora).
function textoCurvo({ texto, r, gc, tamanho, cor, negrito }) {
  const id = `${prefixo}-curva${++contadorDeCaminhos}`
  const base = r - tamanho * 0.35
  const d = arco(base, gc - 180, gc + 180)
  return (
    `<path id="${id}" d="${d}" fill="none"/>` +
    `<text font-size="${arred(tamanho)}" fill="${cor}"${negrito ? ' font-weight="bold"' : ''}>` +
    `<textPath href="#${id}" startOffset="50%" text-anchor="middle">${escapar(texto)}</textPath></text>`
  )
}

function desenhar(grafico) {
  contadorDeCaminhos = 0
  prefixo = grafico.id
  const inicio = grafico.inicio ?? 0
  const fim = grafico.fim ?? inicio + 360
  const completo = fim - inicio >= 359.99
  const linha = grafico.linha ?? '#000000'
  const larguraDaLinha = grafico.larguraDaLinha ?? 1.2
  const fundos = []
  const tracos = []
  const textos = []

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
      const linhas =
        anel.quebrarEm === 'auto'
          ? melhorQuebra(setor.t, { r0, r1: topo, abertura, alinhar: anel.alinhar ?? 'borda', maximo: anel.tamanhoMaximo })
          : linhasDe(setor.t, anel.quebrarEm)
      const gc = (g0 + g1) / 2
      const tamanho = setor.tamanho ?? anel.tamanho
      const modo = anel.modo ?? 'radial'
      if (modo === 'curvo') {
        const t = tamanho ?? Math.min(36, (topo - r0) * 0.55)
        textos.push(textoCurvo({ texto: setor.t, r: (r0 + topo) / 2, gc, tamanho: t, cor, negrito: anel.negrito }))
      } else if (modo === 'tangencial') {
        textos.push(textoTangencial({ linhas, r0, r1: topo, gc, abertura, tamanho, cor }))
      } else {
        textos.push(textoRadial({ linhas, r0, r1: topo, gc, abertura, tamanho, alinhar: anel.alinhar ?? 'borda', cor, maximo: anel.tamanhoMaximo }))
      }
    })

    if (titulo) {
      const cor = titulo.cor ?? anel.corTexto ?? (corEscura(corDoAnel) ? '#ffffff' : '#000000')
      textos.push(textoCurvo({ texto: titulo.t, r: r1 - titulo.altura / 2, gc: titulo.g ?? (a0 + a1) / 2, tamanho: titulo.tamanho ?? titulo.altura * 0.62, cor }))
    }
    for (const extra of anel.textosCurvos ?? []) {
      const cor = extra.cor ?? anel.corTexto ?? (corEscura(corDoAnel) ? '#ffffff' : '#000000')
      textos.push(textoCurvo({ texto: extra.t, r: extra.r ?? (r0 + r1) / 2, gc: extra.g, tamanho: extra.tamanho ?? (r1 - r0) * 0.55, cor }))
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

  let borda = ''
  if (grafico.borda) {
    const { r, largura, cor } = grafico.borda
    borda = `<path d="${arco(r, inicio, fim)}" fill="none" stroke="${cor ?? '#000000'}" stroke-width="${largura}"${completo ? '' : ' stroke-linecap="butt"'}/>`
  }

  // Área visível: o círculo inteiro, ou só a parte que o leque ocupa.
  const rMax = Math.max(...grafico.aneis.map((a) => a.r1), grafico.borda ? grafico.borda.r + grafico.borda.largura / 2 : 0)
  let caixa = [CX - rMax, CY - rMax, CX + rMax, CY + rMax]
  if (!completo) {
    const pts = [[CX, CY]]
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
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" class="grafico" viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" width="${x1 - x0}" height="${y1 - y0}" font-family="${FONTE}">`,
    `<title>${escapar(grafico.titulo)}</title>`,
    `<desc>Centro do gráfico em (${CX}, ${CY}). Ângulos no sentido horário a partir do topo: de ${inicio} a ${fim} graus.</desc>`,
    // Fundo branco só no formato do gráfico (círculo ou leque), sem quadrado em volta.
    completo
      ? `<circle cx="${CX}" cy="${CY}" r="${arred(rMax)}" fill="#ffffff"/>`
      : `<path d="${fatia(0, rMax, inicio, fim)}" fill="#ffffff"/>`,
    `<g fill-rule="evenodd">${fundos.join('\n')}</g>`,
    `<g fill="none" stroke="${linha}" stroke-width="${larguraDaLinha}">${tracos.join('\n')}</g>`,
    `<g>${textos.join('\n')}</g>`,
    borda,
    mioloSvg,
    grafico.extra ?? '',
    `</svg>`,
  ].join('\n')
}

// Cada gráfico é desenhado em português e, com os dicionários de src/content/traducoes, em inglês e espanhol.
// Português fica em src/content/graficos-circulares/; os outros idiomas, numa pasta com o código do idioma.
const IDIOMAS = ['pt', 'en', 'es']

function lerDicionario(idioma) {
  if (idioma === 'pt') return {}
  return JSON.parse(readFileSync(join(raiz, `src/content/traducoes/graficos.${idioma}.json`), 'utf8'))
}

function traduzirGrafico(grafico, dicionario, faltando) {
  const t = (texto) => {
    if (texto === undefined || dicionario === null) return texto
    if (dicionario[texto] !== undefined) return dicionario[texto]
    if (/[A-Za-zÀ-ÿ]/.test(texto) && !/^[\d\s+-]+(cm|Hz|km)\s*\+?$/.test(texto)) faltando.add(texto)
    return texto
  }
  return {
    ...grafico,
    titulo: t(grafico.titulo),
    aneis: grafico.aneis.map((anel) => ({
      ...anel,
      titulo: anel.titulo && { ...anel.titulo, t: t(anel.titulo.t) },
      setores: anel.setores?.map((s) => ({ ...s, t: t(s.t) })),
      textosCurvos: anel.textosCurvos?.map((x) => ({ ...x, t: t(x.t) })),
    })),
    // O texto "Sim Não" do miolo do yin e yang.
    extra: grafico.extra?.replace(/>Sim Não</, () => `>${t('Sim')} ${t('Não')}<`),
  }
}

const dados = JSON.parse(readFileSync(join(raiz, 'src/content/graficos-circulares.json'), 'utf8'))
for (const idioma of IDIOMAS) {
  const pasta = idioma === 'pt' ? 'src/content/graficos-circulares' : `src/content/graficos-circulares/${idioma}`
  mkdirSync(join(raiz, pasta), { recursive: true })
  const dicionario = idioma === 'pt' ? null : lerDicionario(idioma)
  const faltando = new Set()
  for (const grafico of dados) {
    const traduzido = traduzirGrafico(grafico, dicionario, faltando)
    writeFileSync(join(raiz, pasta, `${grafico.id}.svg`), desenhar(traduzido) + '\n')
    console.log(`${pasta}/${grafico.id}.svg`)
  }
  for (const texto of faltando) console.warn(`Sem tradução para ${idioma}: ${JSON.stringify(texto)}`)
}
