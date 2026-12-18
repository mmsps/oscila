// Gerador mínimo de PDF, sem dependências: uma página A4 deitada com um título,
// uma imagem JPEG centralizada e uma linha discreta no rodapé.

export const A4_DEITADA = { largura: 841.89, altura: 595.28 }

// Converte texto para a codificação WinAnsi das fontes padrão do PDF e protege os caracteres especiais.
function textoPdf(texto: string) {
  let saida = ''
  for (const c of texto) {
    const codigo = c.codePointAt(0)!
    saida += codigo <= 0xff ? c : '?'
  }
  return `(${saida.replace(/[\\()]/g, '\\$&')})`
}

function bytesLatin1(texto: string) {
  const bytes = new Uint8Array(texto.length)
  for (let i = 0; i < texto.length; i++) bytes[i] = texto.charCodeAt(i) & 0xff
  return bytes
}

const num = (n: number) => String(Math.round(n * 100) / 100)

export type FolhaPdf = {
  titulo: string
  rodape: string
  jpeg: Uint8Array
  larguraImagem: number // em pixels
  alturaImagem: number
}

export function criarPdf({ titulo, rodape, jpeg, larguraImagem, alturaImagem }: FolhaPdf): Uint8Array {
  const { largura, altura } = A4_DEITADA
  const margem = 40
  const topoDaImagem = altura - margem - 40
  const baseDaImagem = margem + 24
  const escala = Math.min((largura - 2 * margem) / larguraImagem, (topoDaImagem - baseDaImagem) / alturaImagem)
  const w = larguraImagem * escala
  const h = alturaImagem * escala
  const x = (largura - w) / 2
  const y = baseDaImagem + (topoDaImagem - baseDaImagem - h) / 2

  const conteudo = [
    'BT /F1 18 Tf 0.17 0.19 0.23 rg',
    `${num(margem)} ${num(altura - margem - 14)} Td ${textoPdf(titulo)} Tj ET`,
    `q ${num(w)} 0 0 ${num(h)} ${num(x)} ${num(y)} cm /Im1 Do Q`,
    'BT /F1 9 Tf 0.6 0.62 0.66 rg',
    `${num(margem)} ${num(margem - 6)} Td ${textoPdf(rodape)} Tj ET`,
  ].join('\n')

  const partes: Uint8Array[] = []
  const deslocamentos: number[] = []
  let tamanho = 0
  const escrever = (p: string | Uint8Array) => {
    const bytes = typeof p === 'string' ? bytesLatin1(p) : p
    partes.push(bytes)
    tamanho += bytes.length
  }
  const objeto = (n: number, corpo: string) => {
    deslocamentos[n] = tamanho
    escrever(`${n} 0 obj\n${corpo}\nendobj\n`)
  }

  escrever('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n')
  objeto(1, '<< /Type /Catalog /Pages 2 0 R >>')
  objeto(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
  objeto(
    3,
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${largura} ${altura}] ` +
      '/Resources << /Font << /F1 4 0 R >> /XObject << /Im1 5 0 R >> >> /Contents 6 0 R >>',
  )
  objeto(4, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
  deslocamentos[5] = tamanho
  escrever(
    `5 0 obj\n<< /Type /XObject /Subtype /Image /Width ${larguraImagem} /Height ${alturaImagem} ` +
      `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`,
  )
  escrever(jpeg)
  escrever('\nendstream\nendobj\n')
  objeto(6, `<< /Length ${conteudo.length} >>\nstream\n${conteudo}\nendstream`)
  objeto(7, `<< /Title ${textoPdf(titulo)} /Creator ${textoPdf(rodape)} >>`)

  const inicioXref = tamanho
  const linhas = deslocamentos.slice(1).map((d) => `${String(d).padStart(10, '0')} 00000 n \n`)
  escrever(`xref\n0 8\n0000000000 65535 f \n${linhas.join('')}`)
  escrever(`trailer\n<< /Size 8 /Root 1 0 R /Info 7 0 R >>\nstartxref\n${inicioXref}\n%%EOF\n`)

  const pdf = new Uint8Array(tamanho)
  let pos = 0
  for (const p of partes) {
    pdf.set(p, pos)
    pos += p.length
  }
  return pdf
}
