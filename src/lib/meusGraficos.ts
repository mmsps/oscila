// Gráficos criados pela pessoa. Ficam só no aparelho, como os outros dados do app.
import { gravar, ler } from './armazenamento'

export type SetorProprio = { texto: string; cor?: string }
export type GraficoProprio = { id: string; titulo: string; setores: SetorProprio[] }

export const MIN_SETORES = 2
export const MAX_SETORES = 24
export const MAX_TITULO = 60
export const MAX_TEXTO = 40

const CHAVE = 'meus-graficos'
const COR = /^#[0-9a-f]{6}$/i

/** Cores suaves sugeridas quando a pessoa decide colorir o gráfico. */
export const CORES = ['#cfe0d6', '#f3dcc2', '#d5d9ec', '#f0cfcf', '#e9e3b8', '#c9e2e8', '#e2d0e6', '#e4ded4']
export const corSugerida = (i: number) => CORES[i % CORES.length]

function valido(g: unknown): g is GraficoProprio {
  const { id, titulo, setores } = (g ?? {}) as Partial<GraficoProprio>
  return (
    typeof id === 'string' &&
    typeof titulo === 'string' &&
    Array.isArray(setores) &&
    setores.length >= MIN_SETORES &&
    setores.every((s) => typeof s?.texto === 'string' && (s.cor === undefined || COR.test(s.cor)))
  )
}

export function meusGraficos(): GraficoProprio[] {
  const lidos = ler<unknown>(CHAVE, [])
  return Array.isArray(lidos) ? lidos.filter(valido) : []
}

export function buscarMeuGrafico(id: string | undefined) {
  return meusGraficos().find((g) => g.id === id)
}

/** Tira espaços das pontas e as opções sem texto. */
export function limparSetores(setores: SetorProprio[]): SetorProprio[] {
  return setores.map((s) => ({ ...s, texto: s.texto.trim() })).filter((s) => s.texto)
}

/** Leva um item da lista para outra posição. Fora da lista, nada muda. */
export function moverItem<T>(itens: T[], de: number, para: number): T[] {
  if (de === para || !(de in itens) || !(para in itens)) return itens
  const novos = [...itens]
  novos.splice(para, 0, ...novos.splice(de, 1))
  return novos
}

/** Posição em que a linha cai quando é arrastada `distancia` pixels, com uma linha a cada `passo` pixels. */
export function posicaoAoArrastar(de: number, distancia: number, passo: number, total: number) {
  return Math.min(total - 1, Math.max(0, de + Math.round(distancia / passo)))
}

/** Guarda um gráfico novo ou, com o mesmo id, troca o que existe. Devolve false se o aparelho não deixou guardar. */
export function guardarMeuGrafico(grafico: GraficoProprio): boolean {
  const todos = meusGraficos()
  const existe = todos.some((g) => g.id === grafico.id)
  return gravar(CHAVE, existe ? todos.map((g) => (g.id === grafico.id ? grafico : g)) : [...todos, grafico])
}

export function excluirMeuGrafico(id: string): boolean {
  return gravar(
    CHAVE,
    meusGraficos().filter((g) => g.id !== id),
  )
}

/** O prefixo separa os gráficos da pessoa dos que vêm com o app. */
export function novoId(quando = Date.now(), sorte = Math.random()) {
  return `meu-${quando.toString(36)}${Math.floor(sorte * 1296).toString(36)}`
}
