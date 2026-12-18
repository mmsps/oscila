import { useState } from 'react'
import Alvo from '../../components/Alvo/Alvo'
import BarraDeProgresso from '../../components/BarraDeProgresso/BarraDeProgresso'
import ConteudoDoPasso from '../../components/ConteudoDoPasso/ConteudoDoPasso'
import EscolhaDeMovimento from '../../components/EscolhaDeMovimento/EscolhaDeMovimento'
import { treino } from '../../content/treino'
import { movimentosDoInstrumento, nomesDosMovimentos, type Movimento } from '../../lib/instrumentos'
import { useTelaAcesa } from '../../lib/telaAcesa'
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

const { instrumento, titulo, calibracao: textos, pratica } = treino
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

function formatarData(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })
}

function nome(m: Movimento) {
  return nomesDosMovimentos[m].toLowerCase()
}

function palavra(r: Resposta) {
  return r === 'sim' ? 'sim' : 'não'
}

export default function Treinar() {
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
          <h2>{treino.preparo.titulo}</h2>
          <ConteudoDoPasso blocos={treino.preparo.blocos} />
          <Alvo />
          {calibracao && (
            <p className="nota">
              Sua convenção: sim é {nome(calibracao.sim)}, não é {nome(calibracao.nao)}.
            </p>
          )}
          {ultimo && (
            <p className="nota">
              Último treino: {ultimo.acertos} de {ultimo.total} em {formatarData(ultimo.feitoEm)}.
            </p>
          )}
          <div className="botoes">
            {calibracao ? (
              <>
                <button type="button" className="botao secundario" onClick={calibrar}>
                  Calibrar de novo
                </button>
                <button type="button" className="botao primario" onClick={praticar}>
                  Praticar
                </button>
              </>
            ) : (
              <button type="button" className="botao primario" onClick={calibrar}>
                Começar
              </button>
            )}
          </div>
          <p className="fonte">{treino.fonte}</p>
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
              Voltar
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
              Você marcou {nome(escolhido)} para o {ehSim ? 'sim' : 'não'}.
            </p>
          )}
          <p>{textos.verificar.texto}</p>
          <Alvo />
          <div className="botoes">
            <button type="button" className="botao secundario" onClick={() => setEtapa('mudou')}>
              Mudou
            </button>
            <button
              type="button"
              className="botao primario"
              onClick={() => (ehSim ? setEtapa('calibrar-nao') : confirmarNao())}
            >
              Sim, se repetiu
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
              Voltar ao início
            </button>
            <button type="button" className="botao primario" onClick={calibrar}>
              Tentar de novo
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
              Sim é <strong>{nome(calibracao.sim)}</strong>. Não é <strong>{nome(calibracao.nao)}</strong>.
            </p>
          )}
          <p>{textos.convencao.texto}</p>
          <div className="botoes">
            <button type="button" className="botao secundario" onClick={() => setEtapa('preparo')}>
              Voltar ao início
            </button>
            <button type="button" className="botao primario" onClick={praticar}>
              Praticar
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
          <h2>{treino.resultado.titulo}</h2>
          {resultado && (
            <>
              <p className="placar">
                Você acertou <strong>{resultado.acertos}</strong> de {resultado.total}.
              </p>
              <p>
                {resultado.acertos === resultado.total
                  ? treino.resultado.todasCertas
                  : treino.resultado.algumasErradas}
              </p>
              <ol className="lista-resultado">
                {resultado.itens.map((item, i) => (
                  <li key={i} className={item.acertou ? 'acertou' : 'errou'}>
                    <span className="lista-resultado-pergunta">
                      Pedido: {palavra(item.esperada)} ({nome(item.movimentoEsperado)})
                    </span>
                    <span className="nota">Você viu: {nome(item.movimentoVisto)}.</span>
                  </li>
                ))}
              </ol>
            </>
          )}
          <div className="botoes">
            <button type="button" className="botao secundario" onClick={() => setEtapa('preparo')}>
              Voltar ao início
            </button>
            <button type="button" className="botao primario" onClick={praticar}>
              Praticar de novo
            </button>
          </div>
        </section>
      )
    }
  }
}
