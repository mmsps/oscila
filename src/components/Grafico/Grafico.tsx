import { ALTURA, CX, CY, LARGURA, RAIO, RAIO_CENTRO, desenharGrafico } from '../../lib/graficos'
import { aneisDoGrafico, descreverGrafico, type DefinicaoDeGrafico } from '../../content/graficos'

const arco = (r: number) => `M${CX - r} ${CY} A${r} ${r} 0 0 1 ${CX + r} ${CY}`

export default function Grafico({ definicao }: { definicao: DefinicaoDeGrafico }) {
  // Gráfico circular: o SVG já vem desenhado e é colocado direto na página, para poder ser salvo e impresso.
  if (definicao.svg) {
    return (
      <div
        className="grafico-svg"
        role="img"
        aria-label={`${definicao.titulo}: ${descreverGrafico(definicao)}`}
        dangerouslySetInnerHTML={{ __html: definicao.svg }}
      />
    )
  }
  const { fatias, divisorias, limites, rotulos } = desenharGrafico(aneisDoGrafico(definicao))
  return (
    <svg
      className="grafico"
      viewBox={`0 0 ${LARGURA} ${ALTURA}`}
      role="img"
      aria-label={`${definicao.titulo}: ${descreverGrafico(definicao)}`}
    >
      <path className="grafico-fundo" d={`${arco(RAIO)} Z`} />
      {fatias.map((f, i) => (
        <path key={i} d={f.d} fill={f.cor} />
      ))}
      {divisorias.map((l, i) => (
        <line key={i} className="grafico-divisoria" {...l} />
      ))}
      {limites.map((r) => (
        <path key={r} className="grafico-limite" d={arco(r)} />
      ))}
      <path className="grafico-borda" d={arco(RAIO)} />
      <line className="grafico-base" x1={CX - RAIO} y1={CY} x2={CX + RAIO} y2={CY} />
      <path className="grafico-centro" d={`${arco(RAIO_CENTRO)} Z`} />
      <circle className="grafico-ponto" cx={CX} cy={CY - 2} r="5" />
      {rotulos.map((r, i) => (
        <text
          key={i}
          className={r.claro ? 'grafico-rotulo claro' : 'grafico-rotulo'}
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
