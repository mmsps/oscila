import { describe, expect, it } from 'vitest'
import { criarPdf } from './pdf'

const latin1 = (b: Uint8Array) => Array.from(b, (c) => String.fromCharCode(c)).join('')

describe('criarPdf', () => {
  const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xd9])
  const pdf = latin1(criarPdf({ titulo: 'Proteção (aura)', rodape: 'Oscila', jpeg, larguraImagem: 200, alturaImagem: 108 }))

  it('gera um PDF de uma página A4 deitada', () => {
    expect(pdf.startsWith('%PDF-1.4')).toBe(true)
    expect(pdf.trimEnd().endsWith('%%EOF')).toBe(true)
    expect(pdf).toContain('/MediaBox [0 0 841.89 595.28]')
    expect(pdf).toContain('/Width 200 /Height 108')
  })

  it('escreve o título com acentos e parênteses protegidos, e o rodapé', () => {
    expect(pdf).toContain('(Proteção \\(aura\\)) Tj')
    expect(pdf).toContain('(Oscila) Tj')
  })

  it('aponta a tabela xref para o início de cada objeto', () => {
    const xref = pdf.slice(pdf.lastIndexOf('\nxref\n'))
    const deslocamentos = [...xref.matchAll(/^(\d{10}) 00000 n/gm)].map((m) => Number(m[1]))
    expect(deslocamentos).toHaveLength(7)
    deslocamentos.forEach((d, i) => expect(pdf.slice(d).startsWith(`${i + 1} 0 obj`)).toBe(true))
    const startxref = Number(pdf.match(/startxref\n(\d+)/)![1])
    expect(pdf.slice(startxref).startsWith('xref')).toBe(true)
  })
})
