import { ALTURA, CX, CY, LARGURA, RAIO, RAIO_CENTRO, desenharGrafico } from '../../lib/graficos'
import type { DefinicaoDeGrafico } from '../../content/graficos'

export default function Grafico({ definicao }: { definicao: DefinicaoDeGrafico }) {
  const { divisorias, rotulos } = desenharGrafico(definicao.setores)
  return (
    <svg
      className="grafico"
      viewBox={`0 0 ${LARGURA} ${ALTURA}`}
      role="img"
      aria-label={`${definicao.titulo}: ${definicao.setores.join(', ')}`}
    >
      <path className="grafico-fundo" d={`M${CX - RAIO} ${CY} A${RAIO} ${RAIO} 0 0 1 ${CX + RAIO} ${CY} Z`} />
      {divisorias.map((l, i) => (
        <line key={i} className="grafico-divisoria" {...l} />
      ))}
      <path className="grafico-borda" d={`M${CX - RAIO} ${CY} A${RAIO} ${RAIO} 0 0 1 ${CX + RAIO} ${CY}`} />
      <line className="grafico-base" x1={CX - RAIO} y1={CY} x2={CX + RAIO} y2={CY} />
      <path
        className="grafico-centro"
        d={`M${CX - RAIO_CENTRO} ${CY} A${RAIO_CENTRO} ${RAIO_CENTRO} 0 0 1 ${CX + RAIO_CENTRO} ${CY} Z`}
      />
      <circle className="grafico-ponto" cx={CX} cy={CY - 2} r="5" />
      {rotulos.map((r, i) => (
        <text
          key={i}
          className="grafico-rotulo"
          x={r.x}
          y={r.y}
          fontSize={r.tamanho}
          textAnchor={r.ancora}
          dominantBaseline="middle"
          transform={`rotate(${r.rotacao} ${r.x} ${r.y})`}
        >
          {r.texto}
        </text>
      ))}
    </svg>
  )
}
