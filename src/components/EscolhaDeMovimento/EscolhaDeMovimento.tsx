import { useId } from 'react'
import { useIdioma } from '../../lib/idioma'
import { nomesDosMovimentos, type Movimento } from '../../lib/instrumentos'

function Icone({ movimento }: { movimento: Movimento }) {
  const seta = useId()
  const pontas = { markerStart: `url(#${seta})`, markerEnd: `url(#${seta})` }
  const giro = movimento === 'horario' || movimento === 'antihorario'
  return (
    <svg className="icone-movimento" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <marker id={seta} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="2.6" markerHeight="2.6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
        </marker>
      </defs>
      {movimento === 'vertical' && <line x1="12" y1="6" x2="12" y2="18" {...pontas} />}
      {movimento === 'horizontal' && <line x1="6" y1="12" x2="18" y2="12" {...pontas} />}
      {movimento === 'diagonal-direita' && <line x1="7.5" y1="16.5" x2="16.5" y2="7.5" {...pontas} />}
      {movimento === 'diagonal-esquerda' && <line x1="7.5" y1="7.5" x2="16.5" y2="16.5" {...pontas} />}
      {giro && (
        <g transform={movimento === 'antihorario' ? 'translate(24 0) scale(-1 1)' : undefined}>
          <path d="M12 4.5 A7.5 7.5 0 1 1 5.2 9.2" markerEnd={`url(#${seta})`} />
        </g>
      )}
      {movimento === 'infinito' && (
        <path d="M12 12 C10 8.5 4 8.5 4 12 C4 15.5 10 15.5 12 12 C14 8.5 20 8.5 20 12 C20 15.5 14 15.5 12 12 Z" />
      )}
      {movimento === 'nenhum' && (
        <>
          <circle cx="12" cy="12" r="7.5" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" />
        </>
      )}
    </svg>
  )
}

type Props = {
  movimentos: Movimento[]
  aoEscolher: (movimento: Movimento) => void
  indisponivel?: Movimento
}

export default function EscolhaDeMovimento({ movimentos, aoEscolher, indisponivel }: Props) {
  const { t } = useIdioma()
  return (
    <div className="movimentos" role="group" aria-label={t('Movimento')}>
      {movimentos.map((m) => (
        <button
          key={m}
          type="button"
          className="movimento"
          onClick={() => aoEscolher(m)}
          disabled={m === indisponivel}
        >
          <Icone movimento={m} />
          {t(nomesDosMovimentos[m])}
        </button>
      ))}
    </div>
  )
}
