// Traduções do app. O texto em português é a chave: src/content/traducoes.tsv tem uma linha por texto,
// com uma coluna por língua (pt, en, es, zh, ja). Quebras de linha dentro de um texto ficam escritas como \n.

export type Dicionario = Record<string, string>
export type Traduzir = (texto: string, valores?: Record<string, string | number>) => string

const desescapar = (s: string) => s.replace(/\\n/g, '\n')

/** Lê o TSV e devolve o dicionário de uma língua: texto em português → texto traduzido. */
export function lerTraducoes(tsv: string, idioma: string): Dicionario {
  const linhas = tsv.split(/\r?\n/)
  const colunas = linhas[0].split('\t')
  const coluna = colunas.indexOf(idioma)
  const dicionario: Dicionario = {}
  if (coluna < 1) return dicionario
  for (const linha of linhas.slice(1)) {
    if (!linha.trim() || linha.startsWith('#')) continue
    const campos = linha.split('\t')
    const traducao = campos[coluna]?.trim()
    if (traducao) dicionario[desescapar(campos[0])] = desescapar(traducao)
  }
  return dicionario
}

/** Troca {nome} pelos valores, depois de traduzir. */
export function preencher(texto: string, valores?: Record<string, string | number>) {
  if (!valores) return texto
  return texto.replace(/\{(\w+)\}/g, (inteiro, nome: string) => (nome in valores ? String(valores[nome]) : inteiro))
}

export function criarTradutor(dicionario: Dicionario): Traduzir {
  return (texto, valores) => preencher(dicionario[texto] ?? texto, valores)
}

// Campos que não são texto para a pessoa ler: identificadores, cores e opções de desenho.
const NAO_TRADUZIR = new Set(['id', 'instrumento', 'tipo', 'cor', 'c', 'corTexto', 'modo', 'alinhar', 'linha', 'quebrarEm'])

/** Traduz todos os textos de um conteúdo (objeto, lista ou texto), mantendo a mesma forma. */
export function traduzirTextos<T>(valor: T, t: (texto: string) => string): T {
  if (typeof valor === 'string') return t(valor) as T
  if (Array.isArray(valor)) return valor.map((v) => traduzirTextos(v, t)) as T
  if (valor && typeof valor === 'object') {
    const saida: Record<string, unknown> = {}
    for (const [chave, v] of Object.entries(valor)) saida[chave] = NAO_TRADUZIR.has(chave) ? v : traduzirTextos(v, t)
    return saida as T
  }
  return valor
}

/** Todos os textos de um conteúdo, na ordem em que aparecem (para conferir as traduções). */
export function textosDe(valor: unknown, saida: string[] = []): string[] {
  if (typeof valor === 'string') saida.push(valor)
  else if (Array.isArray(valor)) valor.forEach((v) => textosDe(v, saida))
  else if (valor && typeof valor === 'object')
    for (const [chave, v] of Object.entries(valor)) if (!NAO_TRADUZIR.has(chave)) textosDe(v, saida)
  return saida
}
