import { ler, gravar } from './armazenamento'
import type { Instrumento } from './instrumentos'

export type RegistroDeConsagracao = {
  instrumento: Instrumento
  concluidaEm: string // data e hora em ISO 8601
}

const CHAVE = 'consagracoes'

function registros(): RegistroDeConsagracao[] {
  const lidos = ler<unknown>(CHAVE, [])
  return Array.isArray(lidos) ? (lidos as RegistroDeConsagracao[]) : []
}

/** Guarda que a consagração do instrumento foi concluída agora. Devolve o registro salvo. */
export function registrarConsagracao(
  instrumento: Instrumento,
  quando: Date = new Date(),
): RegistroDeConsagracao {
  const registro = { instrumento, concluidaEm: quando.toISOString() }
  const outros = registros().filter((r) => r.instrumento !== instrumento)
  gravar(CHAVE, [...outros, registro])
  return registro
}

/** Última consagração concluída do instrumento, ou null se nunca foi feita. */
export function consagracaoConcluida(instrumento: Instrumento): RegistroDeConsagracao | null {
  return registros().find((r) => r.instrumento === instrumento) ?? null
}
