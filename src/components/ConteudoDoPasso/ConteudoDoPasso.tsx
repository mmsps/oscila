import type { Bloco } from '../../content/tipos'

export default function ConteudoDoPasso({ blocos }: { blocos: Bloco[] }) {
  return (
    <>
      {blocos.map((bloco, i) => {
        switch (bloco.tipo) {
          case 'paragrafo':
            return <p key={i}>{bloco.texto}</p>
          case 'citacao':
            return (
              <blockquote key={i} className="citacao">
                “{bloco.texto}”
              </blockquote>
            )
          case 'lista':
            return (
              <ul key={i} className="lista-passo">
                {bloco.itens.map((item) => (
                  <li key={item.rotulo}>
                    <strong>{item.rotulo}:</strong> {item.texto}
                  </li>
                ))}
              </ul>
            )
        }
      })}
    </>
  )
}
