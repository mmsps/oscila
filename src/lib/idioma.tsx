import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { gravar, ler } from './armazenamento'
import { criarTradutor, lerTraducoes, type Dicionario, type Traduzir } from './traducao'

export type Idioma = 'pt' | 'en' | 'es' | 'zh' | 'ja'

// Cada língua aparece com o próprio nome, para quem não lê português achar a sua.
export const IDIOMAS: { codigo: Idioma; nome: string; locale: string }[] = [
  { codigo: 'pt', nome: 'Português', locale: 'pt-BR' },
  { codigo: 'en', nome: 'English', locale: 'en' },
  { codigo: 'es', nome: 'Español', locale: 'es' },
  { codigo: 'zh', nome: '中文', locale: 'zh-CN' },
  { codigo: 'ja', nome: '日本語', locale: 'ja' },
]

const CHAVE = 'idioma'

type ContextoDeIdioma = {
  idioma: Idioma
  locale: string
  t: Traduzir
  mudarIdioma: (idioma: Idioma) => void
}

const semTraducao = criarTradutor({})

const Contexto = createContext<ContextoDeIdioma>({
  idioma: 'pt',
  locale: 'pt-BR',
  t: semTraducao,
  mudarIdioma: () => {},
})

function idiomaSalvo(): Idioma {
  const salvo = ler<string>(CHAVE, 'pt')
  return IDIOMAS.some((i) => i.codigo === salvo) ? (salvo as Idioma) : 'pt'
}

// As traduções ficam num arquivo à parte, carregado só quando alguém escolhe outra língua.
let traducoes: Promise<string> | null = null
function carregarTraducoes() {
  traducoes ??= import('../content/traducoes.tsv?raw').then((m) => m.default)
  return traducoes
}

export function ProvedorDeIdioma({ children }: { children: ReactNode }) {
  const [idioma, setIdioma] = useState<Idioma>(idiomaSalvo)
  const [dicionario, setDicionario] = useState<{ idioma: Idioma; textos: Dicionario }>({ idioma: 'pt', textos: {} })

  useEffect(() => {
    let ativo = true
    if (idioma === 'pt') setDicionario({ idioma, textos: {} })
    else
      carregarTraducoes().then((tsv) => {
        if (ativo) setDicionario({ idioma, textos: lerTraducoes(tsv, idioma) })
      })
    return () => {
      ativo = false
    }
  }, [idioma])

  // Enquanto o arquivo de traduções carrega, o app segue na língua anterior.
  const atual = IDIOMAS.find((i) => i.codigo === dicionario.idioma)!
  useEffect(() => {
    document.documentElement.lang = atual.locale
  }, [atual])

  const valor = useMemo<ContextoDeIdioma>(
    () => ({
      idioma: dicionario.idioma,
      locale: atual.locale,
      t: criarTradutor(dicionario.textos),
      mudarIdioma: (novo) => {
        gravar(CHAVE, novo)
        setIdioma(novo)
      },
    }),
    [dicionario, atual],
  )

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useIdioma() {
  return useContext(Contexto)
}

/** Data por extenso na língua escolhida, como "3 de março de 2026". */
export function formatarData(iso: string, locale: string) {
  return new Date(iso).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
}
