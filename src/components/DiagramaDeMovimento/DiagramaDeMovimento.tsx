import { useId } from 'react'
import { useIdioma } from '../../lib/idioma'
import { nomesDosMovimentos, type Movimento } from '../../lib/instrumentos'

// Diagrama grande do movimento que o pêndulo deve reproduzir, seguindo a seta.
// Vertical: entre dois objetos iguais. Horizontal: entre dois objetos diferentes.
// Os textos ficam fora do desenho, em src/content.

export type MovimentoDoDiagrama = Extract<Movimento, 'vertical' | 'horizontal' | 'horario' | 'antihorario'>
export const movimentosDoDiagrama: MovimentoDoDiagrama[] = ['vertical', 'horizontal', 'horario', 'antihorario']

const CX = 120
const CY = 100

export default function DiagramaDeMovimento({ movimento }: { movimento: MovimentoDoDiagrama }) {
  const { t } = useIdioma()
  const seta = useId()
  const pontas = { markerStart: `url(#${seta})`, markerEnd: `url(#${seta})` }

  return (
    <svg
      className="diagrama"
      viewBox="0 0 240 200"
      role="img"
      aria-label={t('Movimento {nome}', { nome: t(nomesDosMovimentos[movimento]).toLowerCase() })}
    >
      <defs>
        <marker
          id={seta}
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="3.2"
          markerHeight="3.2"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" className="diagrama-ponta" />
        </marker>
      </defs>

      {movimento === 'vertical' && (
        <>
          <circle cx="48" cy={CY} r="22" className="diagrama-objeto" />
          <circle cx="192" cy={CY} r="22" className="diagrama-objeto" />
          <line x1={CX} y1="26" x2={CX} y2="174" className="diagrama-seta" {...pontas} />
        </>
      )}

      {movimento === 'horizontal' && (
        <>
          <rect x="22" y={CY - 22} width="44" height="44" rx="9" className="diagrama-objeto-vazado" />
          <circle cx="196" cy={CY} r="22" className="diagrama-objeto" />
          <line x1="86" y1={CY} x2="162" y2={CY} className="diagrama-seta" {...pontas} />
        </>
      )}

      {(movimento === 'horario' || movimento === 'antihorario') && (
        <g transform={movimento === 'antihorario' ? `translate(${2 * CX} 0) scale(-1 1)` : undefined}>
          {/* arco de 320°, sentido horário, terminando à direita com a ponta para baixo */}
          <path
            d={`M${CX + 62 * Math.cos(Math.PI * 40 / 180)} ${CY + 62 * Math.sin(Math.PI * 40 / 180)} A62 62 0 1 1 ${CX + 62} ${CY}`}
            className="diagrama-seta"
            markerEnd={`url(#${seta})`}
          />
        </g>
      )}
    </svg>
  )
}
