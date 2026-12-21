import { useIdioma } from '../../lib/idioma'

type Props = {
  atual: number // começa em 1
  total: number
  prefixo?: string
}

// "prefixo" é a chave em português ("Passo", "Pedido"), traduzida aqui.
export default function BarraDeProgresso({ atual, total, prefixo = 'Passo' }: Props) {
  const { t } = useIdioma()
  const rotulo = t('{prefixo} {atual} de {total}', { prefixo: t(prefixo), atual, total })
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
