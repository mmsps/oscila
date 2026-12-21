import { IDIOMAS, useIdioma, type Idioma } from '../../lib/idioma'

// Caixa de seleção da língua do app. Os nomes ficam na própria língua: Português, English, 中文...
export default function EscolhaDeIdioma() {
  const { idioma, t, mudarIdioma } = useIdioma()
  return (
    <label className="escolha-de-idioma">
      <span className="somente-leitor">{t('Idioma')}</span>
      <select value={idioma} onChange={(e) => mudarIdioma(e.target.value as Idioma)}>
        {IDIOMAS.map((i) => (
          <option key={i.codigo} value={i.codigo} lang={i.locale}>
            {i.nome}
          </option>
        ))}
      </select>
    </label>
  )
}
