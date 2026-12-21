import { useMemo, useState } from 'react'
import Alvo from '../../components/Alvo/Alvo'
import BarraDeProgresso from '../../components/BarraDeProgresso/BarraDeProgresso'
import ConteudoDoPasso from '../../components/ConteudoDoPasso/ConteudoDoPasso'
import EscolhaDeMovimento from '../../components/EscolhaDeMovimento/EscolhaDeMovimento'
import { treino } from '../../content/treino'
import { movimentosDoInstrumento, nomesDosMovimentos, type Movimento } from '../../lib/instrumentos'
import { formatarData, useIdioma } from '../../lib/idioma'
import { useTelaAcesa } from '../../lib/telaAcesa'
import { traduzirTextos } from '../../lib/traducao'
import {
  avaliar,
  historicoDeTreinos,
  lerCalibracao,
  registrarTreino,
  salvarCalibracao,
  sortearPedidos,
  type Calibracao,
  type Resposta,
} from '../../lib/treino'

const { instrumento } = treino
const movimentos = movimentosDoInstrumento[instrumento]
const opcoesDaPratica: Movimento[] = [...movimentos, 'nenhum']

type Etapa =
  | 'preparo'
  | 'calibrar-sim'
  | 'verificar-sim'
  | 'calibrar-nao'
  | 'verificar-nao'
  | 'mudou'
  | 'convencao'
  | 'praticar'
  | 'resultado'

export default function Treinar() {
  const { t, locale } = useIdioma()
  const conteudo = useMemo(() => traduzirTextos(treino, t), [t])
  const { titulo, calibracao: textos, pratica } = conteudo
  const nome = (m: Movimento) => t(nomesDosMovimentos[m]).toLowerCase()
  const palavra = (r: Resposta) => (r === 'sim' ? t('sim') : t('não'))
  const data = (iso: string) => formatarData(iso, locale)
  const [etapa, setEtapa] = useState<Etapa>('preparo')
  const [calibracao, setCalibracao] = useState<Calibracao | null>(() => lerCalibracao(instrumento))
  const [sim, setSim] = useState<Movimento | null>(null)
  const [nao, setNao] = useState<Movimento | null>(null)
  const [pedidos, setPedidos] = useState<Resposta[]>([])
  const [vistos, setVistos] = useState<Movimento[]>([])
  const [historico, setHistorico] = useState(() => historicoDeTreinos(instrumento))

  useTelaAcesa(etapa !== 'resultado')

  function calibrar() {
    setSim(null)
    setNao(null)
    setEtapa('calibrar-sim')
  }

  function praticar() {
    setPedidos(sortearPedidos(pratica.quantidade))
    setVistos([])
    setEtapa('praticar')
  }

  function confirmarNao() {
    if (!sim || !nao) return
    setCalibracao(salvarCalibracao(instrumento, sim, nao))
    setEtapa('convencao')
  }

  function marcar(m: Movimento) {
    if (!calibracao) return
    const novos = [...vistos, m]
    setVistos(novos)
    if (novos.length === pedidos.length) {
      const { acertos, total } = avaliar(pedidos, novos, calibracao)
      registrarTreino(instrumento, acertos, total, calibracao)
      setHistorico(historicoDeTreinos(instrumento))
      setEtapa('resultado')
    }
  }

  const ultimo = historico.at(-1)

  switch (etapa) {
    case 'preparo':
      return (
        <section className="treino">
          <h1>{titulo}</h1>
          <h2>{conteudo.preparo.titulo}</h2>
          <ConteudoDoPasso blocos={conteudo.preparo.blocos} />
          <Alvo />
          {calibracao && (
            <p className="nota">
              {t('Sua convenção: sim é {sim}, não é {nao}.', { sim: nome(calibracao.sim), nao: nome(calibracao.nao) })}
            </p>
          )}
          {ultimo && (
            <p className="nota">
              {t('Último treino: {acertos} de {total} em {data}.', {
                acertos: ultimo.acertos,
                total: ultimo.total,
                data: data(ultimo.feitoEm),
              })}
            </p>
          )}
          <div className="botoes">
            {calibracao ? (
              <>
                <button type="button" className="botao secundario" onClick={calibrar}>
                  {t('Calibrar de novo')}
                </button>
                <button type="button" className="botao primario" onClick={praticar}>
                  {t('Praticar')}
                </button>
              </>
            ) : (
              <button type="button" className="botao primario" onClick={calibrar}>
                {t('Começar')}
              </button>
            )}
          </div>
          <p className="fonte">{conteudo.fonte}</p>
        </section>
      )

    case 'calibrar-sim':
    case 'calibrar-nao': {
      const ehSim = etapa === 'calibrar-sim'
      const texto = ehSim ? textos.sim : textos.nao
      return (
        <section className="treino">
          <h1>{titulo}</h1>
          <h2>{texto.titulo}</h2>
          <p>{texto.texto}</p>
          <Alvo compacto />
          <EscolhaDeMovimento
            movimentos={movimentos}
            aoEscolher={(m) => {
              if (ehSim) setSim(m)
              else setNao(m)
              setEtapa(ehSim ? 'verificar-sim' : 'verificar-nao')
            }}
            indisponivel={ehSim ? undefined : (sim ?? undefined)}
          />
          <div className="botoes">
            <button type="button" className="botao secundario" onClick={() => setEtapa(ehSim ? 'preparo' : 'calibrar-sim')}>
              {t('Voltar')}
            </button>
          </div>
        </section>
      )
    }

    case 'verificar-sim':
    case 'verificar-nao': {
      const ehSim = etapa === 'verificar-sim'
      const escolhido = ehSim ? sim : nao
      return (
        <section className="treino">
          <h1>{titulo}</h1>
          <h2>{textos.verificar.titulo}</h2>
          {escolhido && (
            <p className="nota">
              {t(ehSim ? 'Você marcou {movimento} para o sim.' : 'Você marcou {movimento} para o não.', {
                movimento: nome(escolhido),
              })}
            </p>
          )}
          <p>{textos.verificar.texto}</p>
          <Alvo />
          <div className="botoes">
            <button type="button" className="botao secundario" onClick={() => setEtapa('mudou')}>
              {t('Mudou')}
            </button>
            <button
              type="button"
              className="botao primario"
              onClick={() => (ehSim ? setEtapa('calibrar-nao') : confirmarNao())}
            >
              {t('Sim, se repetiu')}
            </button>
          </div>
        </section>
      )
    }

    case 'mudou':
      return (
        <section className="treino">
          <h1>{titulo}</h1>
          <p>{textos.mudou}</p>
          <div className="botoes">
            <button type="button" className="botao secundario" onClick={() => setEtapa('preparo')}>
              {t('Voltar ao início')}
            </button>
            <button type="button" className="botao primario" onClick={calibrar}>
              {t('Tentar de novo')}
            </button>
          </div>
        </section>
      )

    case 'convencao':
      return (
        <section className="treino">
          <h1>{titulo}</h1>
          <h2>{textos.convencao.titulo}</h2>
          {calibracao && (
            <p className="placar">
              {t('Sim é {sim}. Não é {nao}.', { sim: nome(calibracao.sim), nao: nome(calibracao.nao) })}
            </p>
          )}
          <p>{textos.convencao.texto}</p>
          <div className="botoes">
            <button type="button" className="botao secundario" onClick={() => setEtapa('preparo')}>
              {t('Voltar ao início')}
            </button>
            <button type="button" className="botao primario" onClick={praticar}>
              {t('Praticar')}
            </button>
          </div>
        </section>
      )

    case 'praticar': {
      const atual = vistos.length
      return (
        <section className="treino">
          <h1>{titulo}</h1>
          <BarraDeProgresso atual={atual + 1} total={pedidos.length} prefixo="Pedido" />
          <p className="pergunta">{pratica.pedidos[pedidos[atual]]}</p>
          <p className="nota">{pratica.texto}</p>
          <Alvo compacto />
          <EscolhaDeMovimento movimentos={opcoesDaPratica} aoEscolher={marcar} />
        </section>
      )
    }

    case 'resultado': {
      const resultado = calibracao ? avaliar(pedidos, vistos, calibracao) : null
      return (
        <section className="treino">
          <h1>{titulo}</h1>
          <h2>{conteudo.resultado.titulo}</h2>
          {resultado && (
            <>
              <p className="placar">
                {t('Você acertou {acertos} de {total}.', { acertos: resultado.acertos, total: resultado.total })}
              </p>
              <p>
                {resultado.acertos === resultado.total
                  ? conteudo.resultado.todasCertas
                  : conteudo.resultado.algumasErradas}
              </p>
              <ol className="lista-resultado">
                {resultado.itens.map((item, i) => (
                  <li key={i} className={item.acertou ? 'acertou' : 'errou'}>
                    <span className="lista-resultado-pergunta">
                      {t('Pedido: {resposta} ({movimento})', {
                        resposta: palavra(item.esperada),
                        movimento: nome(item.movimentoEsperado),
                      })}
                    </span>
                    <span className="nota">{t('Você viu: {movimento}.', { movimento: nome(item.movimentoVisto) })}</span>
                  </li>
                ))}
              </ol>
            </>
          )}
          <div className="botoes">
            <button type="button" className="botao secundario" onClick={() => setEtapa('preparo')}>
              {t('Voltar ao início')}
            </button>
            <button type="button" className="botao primario" onClick={praticar}>
              {t('Praticar de novo')}
            </button>
          </div>
        </section>
      )
    }
  }
}
