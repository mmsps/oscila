import { describe, expect, it } from 'vitest'
import { criarTradutor, lerTraducoes, traduzirTextos } from './traducao'

const tsv = 'pt\ten\tes\n# comentário\nOlá\tHello\tHola\nUma\\nduas\tOne\\ntwo\t\nVersão {versao}\tVersion {versao}\tVersión {versao}\n'

describe('traduções', () => {
  it('lê a coluna da língua e as quebras de linha', () => {
    expect(lerTraducoes(tsv, 'en')).toEqual({ Olá: 'Hello', 'Uma\nduas': 'One\ntwo', 'Versão {versao}': 'Version {versao}' })
  })

  it('usa o português quando falta a tradução', () => {
    const t = criarTradutor(lerTraducoes(tsv, 'es'))
    expect(t('Uma\nduas')).toBe('Uma\nduas')
    expect(t('Versão {versao}', { versao: '1.2' })).toBe('Versión 1.2')
  })

  it('traduz o conteúdo sem mexer em ids e cores', () => {
    const t = criarTradutor(lerTraducoes(tsv, 'en'))
    expect(traduzirTextos({ id: 'Olá', cor: 'Olá', titulo: 'Olá', itens: ['Olá', 3] }, t)).toEqual({
      id: 'Olá',
      cor: 'Olá',
      titulo: 'Hello',
      itens: ['Hello', 3],
    })
  })
})
