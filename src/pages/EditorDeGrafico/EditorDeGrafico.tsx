import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import Cabecalho from '../../components/Cabecalho/Cabecalho'
import Grafico from '../../components/Grafico/Grafico'
import { useTextos } from '../../content/interface'
import {
  MAX_SETORES,
  MAX_TEXTO,
  MAX_TITULO,
  MIN_SETORES,
  buscarMeuGrafico,
  corSugerida,
  excluirMeuGrafico,
  guardarMeuGrafico,
  limparSetores,
  novoId,
} from '../../lib/meusGraficos'

type Linha = { chave: number; texto: string; cor: string }

export default function EditorDeGrafico() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { editor: t, grafico: tg } = useTextos()
  const [original] = useState(() => buscarMeuGrafico(id))

  const [titulo, setTitulo] = useState(original?.titulo ?? '')
  const [comCores, setComCores] = useState(original?.setores.some((s) => s.cor) ?? false)
  const [linhas, setLinhas] = useState<Linha[]>(() =>
    (original?.setores ?? [{ texto: '' }, { texto: '' }, { texto: '' }]).map((s, i) => ({
      chave: i,
      texto: s.texto,
      cor: ('cor' in s && s.cor) || corSugerida(i),
    })),
  )
  const [erro, setErro] = useState('')

  // Abre no topo, e devolve a lista ao topo, onde ficam os gráficos da pessoa.
  useEffect(() => {
    window.scrollTo(0, 0)
    return () => window.scrollTo(0, 0)
  }, [])

  if (id && !original) {
    return (
      <section>
        <Cabecalho titulo={t.editar} />
        <p>{tg.naoEncontrado}</p>
        <Link to="/graficos" className="botao secundario">
          {tg.verGraficos}
        </Link>
      </section>
    )
  }

  const setores = linhas.map(({ texto, cor }) => (comCores ? { texto, cor } : { texto }))

  const mudar = (chave: number, mudanca: Partial<Linha>) =>
    setLinhas((atuais) => atuais.map((l) => (l.chave === chave ? { ...l, ...mudanca } : l)))

  const subir = (i: number) =>
    setLinhas((atuais) => {
      const novas = [...atuais]
      ;[novas[i - 1], novas[i]] = [novas[i], novas[i - 1]]
      return novas
    })

  const acrescentar = () =>
    setLinhas((atuais) => [
      ...atuais,
      { chave: Math.max(...atuais.map((l) => l.chave)) + 1, texto: '', cor: corSugerida(atuais.length) },
    ])

  function salvar(e: FormEvent) {
    e.preventDefault()
    const nome = titulo.trim()
    const limpos = limparSetores(setores)
    if (!nome) return setErro(t.faltaNome)
    if (limpos.length < MIN_SETORES) return setErro(t.faltamOpcoes)
    if (!guardarMeuGrafico({ id: original?.id ?? novoId(), titulo: nome, setores: limpos })) return setErro(t.erroAoGuardar)
    navigate('/graficos')
  }

  function excluir() {
    if (!original || !window.confirm(t.confirmarExclusao(original.titulo))) return
    if (!excluirMeuGrafico(original.id)) return setErro(t.erroAoGuardar)
    navigate('/graficos')
  }

  return (
    <section>
      <Cabecalho titulo={original ? t.editar : t.criar} />
      <p>{t.introducao}</p>
      <form className="editor" onSubmit={salvar}>
        <div className="editor-previa">
          <Grafico definicao={{ id: 'previa', titulo: titulo || t.previa, setores }} />
        </div>

        <label className="editor-campo">
          {t.nome}
          <input type="text" value={titulo} maxLength={MAX_TITULO} onChange={(e) => setTitulo(e.target.value)} />
        </label>

        <fieldset className="editor-opcoes">
          <legend>{t.opcoes}</legend>
          <label className="editor-cores">
            <input type="checkbox" checked={comCores} onChange={(e) => setComCores(e.target.checked)} />
            {t.usarCores}
          </label>
          <ol>
            {linhas.map((l, i) => (
              <li key={l.chave}>
                <input
                  type="text"
                  value={l.texto}
                  maxLength={MAX_TEXTO}
                  aria-label={t.opcao(i + 1)}
                  placeholder={t.opcao(i + 1)}
                  onChange={(e) => mudar(l.chave, { texto: e.target.value })}
                />
                {comCores && (
                  <input
                    type="color"
                    value={l.cor}
                    aria-label={t.corDaOpcao(i + 1)}
                    onChange={(e) => mudar(l.chave, { cor: e.target.value })}
                  />
                )}
                <button
                  type="button"
                  className="botao-discreto"
                  aria-label={t.subir(i + 1)}
                  disabled={i === 0}
                  onClick={() => subir(i)}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="botao-discreto"
                  aria-label={t.tirar(i + 1)}
                  disabled={linhas.length <= MIN_SETORES}
                  onClick={() => setLinhas((atuais) => atuais.filter((o) => o.chave !== l.chave))}
                >
                  ×
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="botao-discreto" disabled={linhas.length >= MAX_SETORES} onClick={acrescentar}>
            {t.acrescentar}
          </button>
        </fieldset>

        {erro && (
          <p className="editor-erro" role="alert">
            {erro}
          </p>
        )}

        <div className="editor-acoes">
          <button type="button" className="botao secundario" onClick={() => navigate('/graficos')}>
            {t.cancelar}
          </button>
          <button type="submit" className="botao primario">
            {t.salvar}
          </button>
        </div>
        {original && (
          <button type="button" className="botao-discreto editor-excluir" onClick={excluir}>
            {t.excluir}
          </button>
        )}
        <p className="nota">{t.soNoAparelho}</p>
      </form>
    </section>
  )
}
