import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent, type PointerEvent } from 'react'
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
  moverItem,
  novoId,
  posicaoAoArrastar,
} from '../../lib/meusGraficos'

type Linha = { chave: number; texto: string; cor: string }
type Arraste = { chave: number; de: number; para: number; dy: number; passo: number }

// Perto da borda da área visível, a página rola sozinha durante o arraste (em pixels).
const BORDA = 48
const ROLAGEM = 8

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
  const [arraste, setArraste] = useState<Arraste | null>(null)
  const [aviso, setAviso] = useState('')
  const dedo = useRef({ id: -1, y: 0, inicio: 0 })
  const previa = useRef<HTMLDivElement>(null)
  const comFoco = useRef<HTMLElement | null>(null)

  // Ao trocar a linha de lugar na página, o navegador pode tirar o foco do botão: devolve.
  useLayoutEffect(() => {
    comFoco.current?.focus()
    comFoco.current = null
  }, [linhas])

  const de = arraste?.de
  const passo = arraste?.passo
  const total = linhas.length
  useEffect(() => {
    if (de === undefined || passo === undefined) return
    let quadro = 0
    const seguir = () => {
      const { y, inicio } = dedo.current
      const topo = Math.max(0, previa.current?.getBoundingClientRect().bottom ?? 0)
      const base = document.querySelector('.menu')?.getBoundingClientRect().top ?? window.innerHeight
      const dy = y + window.scrollY - inicio
      const para = posicaoAoArrastar(de, dy, passo, total)
      setArraste((a) => (!a || (dy === a.dy && para === a.para) ? a : { ...a, dy, para }))
      if (y < topo + BORDA && para > 0) window.scrollBy(0, -ROLAGEM)
      else if (y > base - BORDA && para < total - 1) window.scrollBy(0, ROLAGEM)
      quadro = requestAnimationFrame(seguir)
    }
    quadro = requestAnimationFrame(seguir)
    return () => cancelAnimationFrame(quadro)
  }, [de, passo, total])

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

  // Durante o arraste, o desenho já mostra a ordem nova.
  const emOrdem = arraste ? moverItem(linhas, arraste.de, arraste.para) : linhas
  const setores = emOrdem.map(({ texto, cor }) => (comCores ? { texto, cor } : { texto }))

  const mudar = (chave: number, mudanca: Partial<Linha>) =>
    setLinhas((atuais) => atuais.map((l) => (l.chave === chave ? { ...l, ...mudanca } : l)))

  function mover(de: number, para: number) {
    if (de === para || para < 0 || para >= linhas.length) return
    comFoco.current = document.activeElement as HTMLElement | null
    setLinhas(moverItem(linhas, de, para))
    setAviso(t.moveu(para + 1, linhas.length))
  }

  function pegar(e: PointerEvent<HTMLButtonElement>, i: number) {
    if (arraste || !e.isPrimary || e.button !== 0) return
    const itens = e.currentTarget.closest('ol')!.children
    const passo = itens[1].getBoundingClientRect().top - itens[0].getBoundingClientRect().top
    e.currentTarget.setPointerCapture(e.pointerId)
    dedo.current = { id: e.pointerId, y: e.clientY, inicio: e.clientY + window.scrollY }
    setArraste({ chave: linhas[i].chave, de: i, para: i, dy: 0, passo })
  }

  function soltar(e: PointerEvent, vale: boolean) {
    if (!arraste || e.pointerId !== dedo.current.id) return
    const dy = e.clientY + window.scrollY - dedo.current.inicio
    if (vale) mover(arraste.de, posicaoAoArrastar(arraste.de, dy, arraste.passo, linhas.length))
    setArraste(null)
  }

  function moverPeloTeclado(e: KeyboardEvent, i: number) {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
    e.preventDefault()
    if (!arraste) mover(i, e.key === 'ArrowUp' ? i - 1 : i + 1)
  }

  // A linha arrastada segue o dedo; as outras abrem espaço para ela.
  function deslocamento(i: number) {
    if (!arraste) return undefined
    const { de, para, dy, passo } = arraste
    if (i === de) return { transform: `translateY(${dy}px)` }
    if (i > de && i <= para) return { transform: `translateY(${-passo}px)` }
    if (i < de && i >= para) return { transform: `translateY(${passo}px)` }
    return undefined
  }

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
        <div className="editor-previa" ref={previa}>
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
          <ol className={arraste ? 'arrastando' : undefined}>
            {linhas.map((l, i) => (
              <li key={l.chave} className={arraste?.chave === l.chave ? 'na-mao' : undefined} style={deslocamento(i)}>
                <button
                  type="button"
                  className="botao-discreto editor-alca"
                  aria-label={t.mover(i + 1)}
                  aria-describedby="editor-como-mover"
                  onPointerDown={(e) => pegar(e, i)}
                  onPointerMove={(e) => {
                    if (e.pointerId === dedo.current.id) dedo.current.y = e.clientY
                  }}
                  onPointerUp={(e) => soltar(e, true)}
                  onPointerCancel={(e) => soltar(e, false)}
                  onKeyDown={(e) => moverPeloTeclado(e, i)}
                  onContextMenu={(e) => e.preventDefault()}
                >
                  <span aria-hidden="true">⠿</span>
                </button>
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
                {/* Leitores de tela no celular não arrastam nem têm setas: este botão é só para eles. */}
                <button
                  type="button"
                  className="so-leitor"
                  tabIndex={-1}
                  aria-disabled={i === 0}
                  onClick={() => mover(i, i - 1)}
                >
                  {t.subir(i + 1)}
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
          <p id="editor-como-mover" hidden>
            {t.comoMover}
          </p>
          <p className="so-leitor" role="status">
            {aviso}
          </p>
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
