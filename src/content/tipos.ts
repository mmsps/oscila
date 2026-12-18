// Formato dos textos guiados em src/content.

export type Bloco =
  | { tipo: 'paragrafo'; texto: string }
  | { tipo: 'citacao'; texto: string }
  | { tipo: 'lista'; itens: { rotulo: string; texto: string }[] }

export type Passo = {
  titulo: string
  subtitulo?: string
  blocos: Bloco[]
}
