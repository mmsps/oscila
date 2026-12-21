import { useTextos } from '../../content/interface'
import { ehIdioma, idiomas, useIdioma } from '../../lib/idioma'

// Escolha do idioma do app. Cada idioma aparece com o próprio nome, para ser reconhecido em qualquer um.
export default function EscolhaDeIdioma() {
  const { idioma, mudarIdioma } = useIdioma()
  const t = useTextos()
  return (
    <label className="escolha-de-idioma">
      <span>{t.idioma}</span>
      <select
        value={idioma}
        onChange={(e) => {
          if (ehIdioma(e.target.value)) mudarIdioma(e.target.value)
        }}
      >
        {idiomas.map((i) => (
          <option key={i.id} value={i.id} lang={i.locale}>
            {i.nome}
          </option>
        ))}
      </select>
    </label>
  )
}
