// Leitura e escrita de JSON no localStorage do aparelho.
// Se o armazenamento não estiver disponível (modo privado, cota cheia), o app segue funcionando sem salvar.

const PREFIXO = 'oscila:'

export function ler<T>(chave: string, padrao: T): T {
  try {
    const bruto = globalThis.localStorage?.getItem(PREFIXO + chave)
    return bruto ? (JSON.parse(bruto) as T) : padrao
  } catch {
    return padrao
  }
}

export function gravar<T>(chave: string, valor: T): boolean {
  try {
    if (!globalThis.localStorage) return false
    globalThis.localStorage.setItem(PREFIXO + chave, JSON.stringify(valor))
    return true
  } catch {
    return false
  }
}
