import dados from './graficos.json'
import circulares from './graficos-circulares.json'
import traducaoEn from './traducoes/graficos.en.json'
import traducaoEs from './traducoes/graficos.es.json'
import { textoDoSetor, type Anel, type Setor } from '../lib/graficos'
import { useIdioma, type Idioma } from '../lib/idioma'

// Um gráfico tem "setores" (um anel só) ou "aneis" (vários, de fora para dentro).
// Cada setor é um texto ou { "texto": "...", "cor": "#rrggbb" }.
export type DefinicaoDeGrafico = {
  id: string // usado no endereço: letras minúsculas, números e hífens
  titulo: string
  descricao?: string
  fonte?: string
  setores?: Setor[] // da esquerda para a direita
  aneis?: Anel[]
  // Gráficos circulares: o desenho pronto, gerado por scripts/desenhar-graficos.mjs, e os textos de cada anel.
  svg?: string
  textos?: string[][]
}

type GraficoCircular = {
  id: string
  titulo: string
  descricao?: string
  fonte?: string
  aneis: { setores?: { t?: string }[] }[]
}

type Graficos = {
  titulo: string
  introducao: string
  girar: string
  graficos: DefinicaoDeGrafico[]
}

// Os textos dos gráficos são escritos em português. Em inglês e espanhol, cada texto é trocado pela
// tradução em src/content/traducoes; o que não tiver tradução (números, por exemplo) fica como está.
export const dicionarios: Record<Idioma, Record<string, string>> = { pt: {}, en: traducaoEn, es: traducaoEs }

// Desenhos prontos: português em graficos-circulares/, os outros idiomas em graficos-circulares/<idioma>/.
const desenhos = import.meta.glob<string>('./graficos-circulares/**/*.svg', { query: '?raw', import: 'default', eager: true })

function desenho(idioma: Idioma, id: string) {
  const pasta = idioma === 'pt' ? './graficos-circulares' : `./graficos-circulares/${idioma}`
  return desenhos[`${pasta}/${id}.svg`]?.replace(/^<\?xml[^>]*>\s*/, '')
}

function montar(idioma: Idioma): Graficos {
  const dicionario = dicionarios[idioma]
  const t = (texto: string) => dicionario[texto] ?? texto
  const talvez = (texto?: string) => (texto === undefined ? undefined : t(texto))
  const base = dados as Graficos

  const semicirculos = base.graficos.map((g) => ({
    ...g,
    titulo: t(g.titulo),
    descricao: talvez(g.descricao),
    fonte: talvez(g.fonte),
    setores: g.setores?.map(traduzirSetor),
    aneis: g.aneis?.map((anel) => ({ ...anel, setores: anel.setores.map(traduzirSetor) })),
  }))

  function traduzirSetor(s: Setor): Setor {
    return typeof s === 'string' ? t(s) : { ...s, texto: t(s.texto) }
  }

  const redondos = (circulares as GraficoCircular[]).map((c) => ({
    id: c.id,
    titulo: t(c.titulo),
    descricao: talvez(c.descricao),
    fonte: talvez(c.fonte),
    svg: desenho(idioma, c.id),
    textos: c.aneis
      .map((a) => (a.setores ?? []).flatMap((s) => (s.t ? [t(s.t).replace(/\n/g, ' ')] : [])))
      .filter((textos) => textos.length),
  }))

  return {
    titulo: t(base.titulo),
    introducao: t(base.introducao),
    girar: t(base.girar),
    graficos: [...semicirculos, ...redondos],
  }
}

export const graficosPorIdioma: Record<Idioma, Graficos> = { pt: montar('pt'), en: montar('en'), es: montar('es') }

export const graficos = graficosPorIdioma.pt

export function useGraficos() {
  return graficosPorIdioma[useIdioma().idioma]
}

export function buscarGrafico(id: string | undefined, idioma: Idioma = 'pt') {
  return graficosPorIdioma[idioma].graficos.find((g) => g.id === id)
}

export function aneisDoGrafico(g: DefinicaoDeGrafico): Anel[] {
  return g.aneis ?? [{ setores: g.setores ?? [] }]
}

export function descreverGrafico(g: DefinicaoDeGrafico) {
  if (g.textos) return g.textos.map((t) => t.join(', ')).join('; ')
  return aneisDoGrafico(g)
    .map((anel) => anel.setores.map(textoDoSetor).join(', '))
    .join('; ')
}
