import { gravar, ler } from './armazenamento'
import type { Instrumento, Movimento } from './instrumentos'

export type Resposta = 'sim' | 'nao'

export type Calibracao = {
  instrumento: Instrumento
  sim: Movimento
  nao: Movimento
  calibradaEm: string // ISO 8601
}

export type RegistroDeTreino = {
  instrumento: Instrumento
  feitoEm: string // ISO 8601
  acertos: number
  total: number
  calibracao: { sim: Movimento; nao: Movimento }
}

export type ItemDoResultado = {
  esperada: Resposta
  movimentoEsperado: Movimento
  movimentoVisto: Movimento
  acertou: boolean
}

const CHAVE_CALIBRACOES = 'calibracoes'
const CHAVE_TREINOS = 'treinos'
const LIMITE_DO_HISTORICO = 100

function lista<T>(chave: string): T[] {
  const lidos = ler<unknown>(chave, [])
  return Array.isArray(lidos) ? (lidos as T[]) : []
}

// Calibração: um registro por instrumento.

export function lerCalibracao(instrumento: Instrumento): Calibracao | null {
  return lista<Calibracao>(CHAVE_CALIBRACOES).find((c) => c.instrumento === instrumento) ?? null
}

export function salvarCalibracao(
  instrumento: Instrumento,
  sim: Movimento,
  nao: Movimento,
  quando: Date = new Date(),
): Calibracao {
  if (sim === nao) throw new Error('O sim e o não precisam ser movimentos diferentes.')
  if (sim === 'nenhum' || nao === 'nenhum') throw new Error('A convenção precisa de um movimento.')
  const calibracao = { instrumento, sim, nao, calibradaEm: quando.toISOString() }
  const outras = lista<Calibracao>(CHAVE_CALIBRACOES).filter((c) => c.instrumento !== instrumento)
  gravar(CHAVE_CALIBRACOES, [...outras, calibracao])
  return calibracao
}

// Pedidos da prática ("me dê um sim" / "me dê um não"): metade de cada, em ordem sorteada.

export function sortearPedidos(quantidade: number, aleatorio: () => number = Math.random): Resposta[] {
  const pedidos: Resposta[] = Array.from({ length: quantidade }, (_, i) => (i % 2 === 0 ? 'sim' : 'nao'))
  for (let i = pedidos.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1))
    ;[pedidos[i], pedidos[j]] = [pedidos[j], pedidos[i]]
  }
  return pedidos
}

// Resultado de um treino.

export function avaliar(
  esperadas: Resposta[],
  vistos: Movimento[],
  calibracao: Pick<Calibracao, 'sim' | 'nao'>,
): { acertos: number; total: number; itens: ItemDoResultado[] } {
  const itens = esperadas.map((esperada, i) => {
    const movimentoEsperado = calibracao[esperada]
    const movimentoVisto = vistos[i]
    return { esperada, movimentoEsperado, movimentoVisto, acertou: movimentoVisto === movimentoEsperado }
  })
  return { acertos: itens.filter((i) => i.acertou).length, total: esperadas.length, itens }
}

// Histórico de treinos, do mais antigo para o mais recente. Guarda os últimos 100.

export function registrarTreino(
  instrumento: Instrumento,
  acertos: number,
  total: number,
  calibracao: Pick<Calibracao, 'sim' | 'nao'>,
  quando: Date = new Date(),
): RegistroDeTreino {
  const registro = {
    instrumento,
    feitoEm: quando.toISOString(),
    acertos,
    total,
    calibracao: { sim: calibracao.sim, nao: calibracao.nao },
  }
  const todos = [...lista<RegistroDeTreino>(CHAVE_TREINOS), registro].slice(-LIMITE_DO_HISTORICO)
  gravar(CHAVE_TREINOS, todos)
  return registro
}

export function historicoDeTreinos(instrumento: Instrumento): RegistroDeTreino[] {
  return lista<RegistroDeTreino>(CHAVE_TREINOS).filter((t) => t.instrumento === instrumento)
}
