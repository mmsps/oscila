import { beforeEach, describe, expect, it, vi } from 'vitest'
import { consagracaoConcluida, registrarConsagracao } from './consagracao'

function localStorageDeTeste(): Storage {
  const dados = new Map<string, string>()
  return {
    get length() {
      return dados.size
    },
    clear: () => dados.clear(),
    getItem: (k) => dados.get(k) ?? null,
    key: (i) => [...dados.keys()][i] ?? null,
    removeItem: (k) => void dados.delete(k),
    setItem: (k, v) => void dados.set(k, String(v)),
  }
}

describe('registro da consagração', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', localStorageDeTeste())
  })

  it('começa sem consagração', () => {
    expect(consagracaoConcluida('pendulo')).toBeNull()
  })

  it('guarda o instrumento e a data da conclusão', () => {
    registrarConsagracao('pendulo', new Date('2026-12-18T12:00:00Z'))
    expect(consagracaoConcluida('pendulo')).toEqual({
      instrumento: 'pendulo',
      concluidaEm: '2026-12-18T12:00:00.000Z',
    })
    expect(localStorage.getItem('oscila:consagracoes')).toContain('"instrumento":"pendulo"')
  })

  it('ao consagrar de novo, fica só o registro mais recente', () => {
    registrarConsagracao('pendulo', new Date('2026-01-01T00:00:00Z'))
    registrarConsagracao('pendulo', new Date('2026-02-01T00:00:00Z'))
    expect(consagracaoConcluida('pendulo')?.concluidaEm).toBe('2026-02-01T00:00:00.000Z')
    expect(JSON.parse(localStorage.getItem('oscila:consagracoes')!)).toHaveLength(1)
  })

  it('não quebra quando o armazenamento falha', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('bloqueado')
      },
      setItem: () => {
        throw new Error('bloqueado')
      },
    })
    expect(() => registrarConsagracao('pendulo')).not.toThrow()
    expect(consagracaoConcluida('pendulo')).toBeNull()
  })
})
