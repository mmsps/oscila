import Aviso from '../../components/Aviso/Aviso'
import { useIdioma } from '../../lib/idioma'

export default function Inicio() {
  const { t } = useIdioma()
  return (
    <section className="inicio">
      <h1>Oscila</h1>
      <p>{t('Boas-vindas. Respire com calma: vamos aprender juntos, um passo de cada vez.')}</p>
      <Aviso titulo={t('Antes de começar')}>
        {t(
          'Recomendamos ligar o modo avião durante as sessões, para que notificações e chamadas não interrompam o seu momento.',
        )}
      </Aviso>
    </section>
  )
}
