// Idioma do app: português, inglês ou espanhol. A escolha fica guardada no aparelho.
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { gravar, ler } from './armazenamento'

export type Idioma = 'pt' | 'en' | 'es'

export const idiomas: { id: Idioma; nome: string; locale: string }[] = [
  { id: 'pt', nome: 'Português', locale: 'pt-BR' },
  { id: 'en', nome: 'English', locale: 'en-US' },
  { id: 'es', nome: 'Español', locale: 'es' },
]

const CHAVE = 'idioma'

export function ehIdioma(valor: unknown): valor is Idioma {
  return idiomas.some((i) => i.id === valor)
}

export function localeDo(idioma: Idioma) {
  return idiomas.find((i) => i.id === idioma)!.locale
}

/** Idioma escolhido antes; senão, o do aparelho, quando for inglês ou espanhol; senão, português. */
export function idiomaInicial(preferidos: readonly string[] = globalThis.navigator?.languages ?? []): Idioma {
  const guardado = ler<unknown>(CHAVE, null)
  if (ehIdioma(guardado)) return guardado
  for (const p of preferidos) {
    const codigo = p.slice(0, 2).toLowerCase()
    if (ehIdioma(codigo)) return codigo
  }
  return 'pt'
}

type ValorDoContexto = { idioma: Idioma; mudarIdioma: (idioma: Idioma) => void }

// Sem o provedor (nos testes), o app fica em português.
const Contexto = createContext<ValorDoContexto>({ idioma: 'pt', mudarIdioma: () => {} })

export function ProvedorDeIdioma({ children, inicial }: { children: ReactNode; inicial?: Idioma }) {
  const [idioma, setIdioma] = useState<Idioma>(() => inicial ?? idiomaInicial())

  useEffect(() => {
    document.documentElement.lang = localeDo(idioma)
  }, [idioma])

  const mudarIdioma = (novo: Idioma) => {
    gravar(CHAVE, novo)
    setIdioma(novo)
  }

  return <Contexto.Provider value={{ idioma, mudarIdioma }}>{children}</Contexto.Provider>
}

export function useIdioma() {
  return useContext(Contexto)
}

/** Formata uma data ISO por extenso, no idioma do app. */
export function useFormatarData() {
  const locale = localeDo(useIdioma().idioma)
  return (iso: string) => new Date(iso).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
}
