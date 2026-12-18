type Props = {
  atual: number // começa em 1
  total: number
}

export default function BarraDeProgresso({ atual, total }: Props) {
  const rotulo = `Passo ${atual} de ${total}`
  return (
    <div className="progresso">
      <span className="progresso-texto">{rotulo}</span>
      <div
        className="progresso-trilho"
        role="progressbar"
        aria-label={rotulo}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={atual}
      >
        <div className="progresso-barra" style={{ width: `${(atual / total) * 100}%` }} />
      </div>
    </div>
  )
}
