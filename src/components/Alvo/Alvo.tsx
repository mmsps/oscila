import { useIdioma } from '../../lib/idioma'

// Alvo com uma cruz no centro, para posicionar o instrumento sobre o celular deitado.
export default function Alvo({ compacto = false }: { compacto?: boolean }) {
  const { t } = useIdioma()
  return (
    <svg className={compacto ? 'alvo compacto' : 'alvo'} viewBox="0 0 200 200" role="img" aria-label={t('Alvo com uma cruz no centro')}>
      <circle cx="100" cy="100" r="96" className="alvo-anel" />
      <circle cx="100" cy="100" r="70" className="alvo-anel" />
      <circle cx="100" cy="100" r="44" className="alvo-anel" />
      <circle cx="100" cy="100" r="18" className="alvo-anel alvo-anel-central" />
      <line x1="100" y1="4" x2="100" y2="196" className="alvo-cruz" />
      <line x1="4" y1="100" x2="196" y2="100" className="alvo-cruz" />
      <circle cx="100" cy="100" r="3.5" className="alvo-centro" />
    </svg>
  )
}
