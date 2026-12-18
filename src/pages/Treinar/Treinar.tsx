import { useState } from 'react'
import Alvo from '../../components/Alvo/Alvo'
import BarraDeProgresso from '../../components/BarraDeProgresso/BarraDeProgresso'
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
  type Calibracao,
} from '../../lib/treino'

const { instrumento, titulo, perguntas } = treino
const movimentos = movimentosDoInstrumento[instrumento]

type Etapa = 'preparo' | 'calibrar-sim' | 'calibrar-nao' | 'praticar' | 'resultado'

function formatarData(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })
}

function nomeMinusculo(m: Movimento) {
  return nomesDosMovimentos[m].toLowerCase()
}

export default function Treinar() {
  const [etapa, setEtapa] = useState<Etapa>('preparo')
  const [calibracao, setCalibracao] = useState<Calibracao | null>(() => lerCalibracao(instrumento))
  const [simEscolhido, setSimEscolhido] = useState<Movimento | null>(null)
  const [vistos, setVistos] = useState<Movimento[]>([])
  const [historico, setHistorico] = useState(() => historicoDeTreinos(instrumento))

  useTelaAcesa(etapa !== 'resultado')

  function comecarPratica() {
    setVistos([])
    setEtapa('praticar')
  }

  function escolherSim(m: Movimento) {
    setSimEscolhido(m)
    setEtapa('calibrar-nao')
  }

  function escolherNao(m: Movimento) {
    if (!simEscolhido) return
    setCalibracao(salvarCalibracao(instrumento, simEscolhido, m))
    comecarPratica()
  }

  function marcar(m: Movimento) {
    if (!calibracao) return
    const novos = [...vistos, m]
    setVistos(novos)
    if (novos.length === perguntas.length) {
      const { acertos, total } = avaliar(perguntas, novos, calibracao)
      registrarTreino(instrumento, acertos, total, calibracao)
      setHistorico(historicoDeTreinos(instrumento))
      setEtapa('resultado')
    }
  }

  const ultimo = historico.at(-1)

  if (etapa === 'preparo') {
    return (
      <section className="treino">
        <h1>{titulo}</h1>
        <h2>{treino.preparo.titulo}</h2>
        <p>{treino.preparo.texto}</p>
        <Alvo />
        {calibracao && (
          <p className="nota">
            Sua calibração: sim é {nomeMinusculo(calibracao.sim)}, não é {nomeMinusculo(calibracao.nao)}.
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
              <button type="button" className="botao secundario" onClick={() => setEtapa('calibrar-sim')}>
                Calibrar de novo
              </button>
              <button type="button" className="botao primario" onClick={comecarPratica}>
                Começar
              </button>
            </>
          ) : (
            <button type="button" className="botao primario" onClick={() => setEtapa('calibrar-sim')}>
              Calibrar
            </button>
          )}
        </div>
      </section>
    )
  }

  if (etapa === 'calibrar-sim' || etapa === 'calibrar-nao') {
    const texto = etapa === 'calibrar-sim' ? treino.calibracao.sim : treino.calibracao.nao
    return (
      <section className="treino">
        <h1>{titulo}</h1>
        <h2>{texto.titulo}</h2>
        <p>{texto.texto}</p>
        <Alvo />
        <EscolhaDeMovimento
          movimentos={movimentos}
          aoEscolher={etapa === 'calibrar-sim' ? escolherSim : escolherNao}
          indisponivel={etapa === 'calibrar-nao' ? (simEscolhido ?? undefined) : undefined}
        />
        <div className="botoes">
          <button
            type="button"
            className="botao secundario"
            onClick={() => setEtapa(etapa === 'calibrar-sim' ? 'preparo' : 'calibrar-sim')}
          >
            Voltar
          </button>
        </div>
      </section>
    )
  }

  if (etapa === 'praticar') {
    if (perguntas.length === 0) {
      return (
        <section className="treino">
          <h1>{titulo}</h1>
          <p className="nota">{treino.semPerguntas}</p>
          <div className="botoes">
            <button type="button" className="botao secundario" onClick={() => setEtapa('preparo')}>
              Voltar ao início
            </button>
          </div>
        </section>
      )
    }
    const atual = vistos.length
    return (
      <section className="treino">
        <h1>{titulo}</h1>
        <BarraDeProgresso atual={atual + 1} total={perguntas.length} prefixo="Pergunta" />
        <p className="pergunta">{perguntas[atual].texto}</p>
        <p className="nota">{treino.pratica.texto}</p>
        <Alvo />
        <EscolhaDeMovimento movimentos={movimentos} aoEscolher={marcar} />
      </section>
    )
  }

  // resultado
  const resultado = calibracao ? avaliar(perguntas, vistos, calibracao) : null
  return (
    <section className="treino">
      <h1>{titulo}</h1>
      <h2>{treino.resultado.titulo}</h2>
      {resultado && (
        <>
          <p className="placar">
            Você acertou <strong>{resultado.acertos}</strong> de {resultado.total}.
          </p>
          <ol className="lista-resultado">
            {resultado.itens.map((item, i) => (
              <li key={i} className={item.acertou ? 'acertou' : 'errou'}>
                <span className="lista-resultado-pergunta">{item.pergunta.texto}</span>
                <span className="nota">
                  Resposta: {item.pergunta.resposta === 'sim' ? 'sim' : 'não'} ({nomeMinusculo(item.movimentoEsperado)}).
                  Você viu: {nomeMinusculo(item.movimentoVisto)}.
                </span>
              </li>
            ))}
          </ol>
        </>
      )}
      <div className="botoes">
        <button type="button" className="botao secundario" onClick={() => setEtapa('preparo')}>
          Voltar ao início
        </button>
        <button type="button" className="botao primario" onClick={comecarPratica}>
          Treinar de novo
        </button>
      </div>
    </section>
  )
}
