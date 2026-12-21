import { useIdioma } from '../../lib/idioma'

export default function Sobre() {
  const { t } = useIdioma()
  return (
    <section>
      <h1>{t('Sobre')}</h1>
      <p className="exemplo">{t('Conteúdo de exemplo. O texto sobre o Oscila ainda vai ser adicionado.')}</p>

      <h2 className="sobre-subtitulo">{t('Instalar no celular')}</h2>
      <p>
        {t(
          'No Android, abra o menu do navegador e toque em “Instalar app” ou “Adicionar à tela inicial”. No iPhone, abra no Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”.',
        )}
      </p>
      <p>{t('Depois de aberto uma vez, o Oscila funciona sem internet, inclusive no modo avião.')}</p>

      <p className="sobre-versao">{t('Versão {versao}', { versao: __VERSAO__ })}</p>
    </section>
  )
}
