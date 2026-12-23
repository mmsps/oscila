import { useState } from 'react'
import Cabecalho from '../../components/Cabecalho/Cabecalho'
import Alvo from '../../components/Alvo/Alvo'
import BarraDeProgresso from '../../components/BarraDeProgresso/BarraDeProgresso'
import ConteudoDoPasso from '../../components/ConteudoDoPasso/ConteudoDoPasso'
import EscolhaDeMovimento from '../../components/EscolhaDeMovimento/EscolhaDeMovimento'
import { useTextos } from '../../content/interface'
import { useTreino } from '../../content/treino'
import { useFormatarData } from '../../lib/idioma'
import { movimentosDoInstrumento, type Movimento } from '../../lib/instrumentos'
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
  const treino = useTreino()
  const { instrumento, titulo, calibracao: textos, pratica } = treino
  const movimentos = movimentosDoInstrumento[instrumento]
  const opcoesDaPratica: Movimento[] = [...movimentos, 'nenhum']
  const t = useTextos()
  const formatarData = useFormatarData()
  const nome = (m: Movimento) => t.movimentos[m].toLowerCase()
  const palavra = (r: Resposta) => (r === 'sim' ? t.treinar.sim : t.treinar.nao)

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
          <Cabecalho titulo={titulo} />
          <h2>{treino.preparo.titulo}</h2>
          <ConteudoDoPasso blocos={treino.preparo.blocos} />
          <Alvo />
          {calibracao && (
            <p className="nota">
              {t.treinar.suaConvencao(nome(calibracao.sim), nome(calibracao.nao))}
            </p>
          )}
          {ultimo && (
            <p className="nota">
              {t.treinar.ultimoTreino(ultimo.acertos, ultimo.total, formatarData(ultimo.feitoEm))}
            </p>
          )}
          <div className="botoes">
            {calibracao ? (
              <>
                <button type="button" className="botao secundario" onClick={calibrar}>
                  {t.treinar.calibrarDeNovo}
                </button>
                <button type="button" className="botao primario" onClick={praticar}>
                  {t.treinar.praticar}
                </button>
              </>
            ) : (
              <button type="button" className="botao primario" onClick={calibrar}>
                {t.treinar.comecar}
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
          <Cabecalho titulo={titulo} />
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
              {t.voltar}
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
          <Cabecalho titulo={titulo} />
          <h2>{textos.verificar.titulo}</h2>
          {escolhido && (
            <p className="nota">
              {t.treinar.voceMarcou(nome(escolhido), ehSim ? t.treinar.sim : t.treinar.nao)}
            </p>
          )}
          <p>{textos.verificar.texto}</p>
          <Alvo />
          <div className="botoes">
            <button type="button" className="botao secundario" onClick={() => setEtapa('mudou')}>
              {t.treinar.mudou}
            </button>
            <button
              type="button"
              className="botao primario"
              onClick={() => (ehSim ? setEtapa('calibrar-nao') : confirmarNao())}
            >
              {t.treinar.serepetiu}
            </button>
          </div>
        </section>
      )
    }

    case 'mudou':
      return (
        <section className="treino">
          <Cabecalho titulo={titulo} />
          <p>{textos.mudou}</p>
          <div className="botoes">
            <button type="button" className="botao secundario" onClick={() => setEtapa('preparo')}>
              {t.voltarAoInicio}
            </button>
            <button type="button" className="botao primario" onClick={calibrar}>
              {t.treinar.tentarDeNovo}
            </button>
          </div>
        </section>
      )

    case 'convencao':
      return (
        <section className="treino">
          <Cabecalho titulo={titulo} />
          <h2>{textos.convencao.titulo}</h2>
          {calibracao && (
            <p className="placar">
              {t.treinar.simE} <strong>{nome(calibracao.sim)}</strong>. {t.treinar.naoE} <strong>{nome(calibracao.nao)}</strong>.
            </p>
          )}
          <p>{textos.convencao.texto}</p>
          <div className="botoes">
            <button type="button" className="botao secundario" onClick={() => setEtapa('preparo')}>
              {t.voltarAoInicio}
            </button>
            <button type="button" className="botao primario" onClick={praticar}>
              {t.treinar.praticar}
            </button>
          </div>
        </section>
      )

    case 'praticar': {
      const atual = vistos.length
      return (
        <section className="treino">
          <Cabecalho titulo={titulo} />
          <BarraDeProgresso atual={atual + 1} total={pedidos.length} prefixo={t.pedido} />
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
          <Cabecalho titulo={titulo} />
          <h2>{treino.resultado.titulo}</h2>
          {resultado && (
            <>
              <p className="placar">
                {t.treinar.voceAcertou(resultado.acertos, resultado.total)[0]} <strong>{resultado.acertos}</strong>{' '}
                {t.treinar.voceAcertou(resultado.acertos, resultado.total)[1]}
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
                      {t.treinar.pedidoFeito(palavra(item.esperada), nome(item.movimentoEsperado))}
                    </span>
                    <span className="nota">{t.treinar.voceViu(nome(item.movimentoVisto))}</span>
                  </li>
                ))}
              </ol>
            </>
          )}
          <div className="botoes">
            <button type="button" className="botao secundario" onClick={() => setEtapa('preparo')}>
              {t.voltarAoInicio}
            </button>
            <button type="button" className="botao primario" onClick={praticar}>
              {t.treinar.praticarDeNovo}
            </button>
          </div>
        </section>
      )
    }
  }
}
