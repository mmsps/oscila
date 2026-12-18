export default function Sobre() {
  return (
    <section>
      <h1>Sobre</h1>
      <p className="exemplo">Conteúdo de exemplo. O texto sobre o Oscila ainda vai ser adicionado.</p>

      <h2 className="sobre-subtitulo">Instalar no celular</h2>
      <p>
        No Android, abra o menu do navegador e toque em “Instalar app” ou “Adicionar à tela inicial”. No iPhone,
        abra no Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”.
      </p>
      <p>Depois de aberto uma vez, o Oscila funciona sem internet, inclusive no modo avião.</p>

      <p className="sobre-versao">{`Versão ${__VERSAO__}`}</p>
    </section>
  )
}
