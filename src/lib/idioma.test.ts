import { afterEach, describe, expect, it, vi } from 'vitest'
import { idiomaInicial } from './idioma'

function armazenamentoCom(valores: Record<string, string>) {
  return { getItem: (chave: string) => valores[chave] ?? null, setItem: () => {} }
}

describe('idioma inicial', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('usa o idioma do aparelho quando for inglês ou espanhol', () => {
    expect(idiomaInicial(['en-US'])).toBe('en')
    expect(idiomaInicial(['es-MX', 'en'])).toBe('es')
    expect(idiomaInicial(['pt-BR'])).toBe('pt')
  })

  it('cai no português quando o aparelho está em outro idioma', () => {
    expect(idiomaInicial(['fr-FR', 'de'])).toBe('pt')
    expect(idiomaInicial([])).toBe('pt')
  })

  it('prefere o idioma que a pessoa escolheu antes', () => {
    vi.stubGlobal('localStorage', armazenamentoCom({ 'oscila:idioma': '"es"' }))
    expect(idiomaInicial(['en-US'])).toBe('es')
  })

  it('ignora um valor guardado que não é um idioma do app', () => {
    vi.stubGlobal('localStorage', armazenamentoCom({ 'oscila:idioma': '"fr"' }))
    expect(idiomaInicial(['en-US'])).toBe('en')
  })
})
