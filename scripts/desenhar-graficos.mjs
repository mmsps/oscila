// Salva os gráficos circulares como arquivos SVG, numa língua, em graficos-svg/<língua>/.
// O app desenha os mesmos gráficos sozinho; este script serve para ter os arquivos à mão.
// Uso: node scripts/desenhar-graficos.mjs [pt|en|es|zh|ja]

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { desenharCircular } from '../src/lib/desenhoCircular.ts'
import { lerTraducoes, traduzirTextos } from '../src/lib/traducao.ts'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const idioma = process.argv[2] ?? 'pt'
const dados = JSON.parse(readFileSync(join(raiz, 'src/content/graficos-circulares.json'), 'utf8'))
const dicionario = idioma === 'pt' ? {} : lerTraducoes(readFileSync(join(raiz, 'src/content/traducoes.tsv'), 'utf8'), idioma)
const t = (texto) => dicionario[texto] ?? texto

const destino = join(raiz, 'graficos-svg', idioma)
mkdirSync(destino, { recursive: true })
for (const grafico of dados) {
  const svg = desenharCircular(traduzirTextos(grafico, t), { ajustar: idioma !== 'pt' })
  writeFileSync(join(destino, `${grafico.id}.svg`), `<?xml version="1.0" encoding="UTF-8"?>\n${svg}\n`)
  console.log(`graficos-svg/${idioma}/${grafico.id}.svg`)
}
