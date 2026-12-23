# Roteiro

Passos combinados para o fim do projeto, depois que o app estiver completo.
As regras das lojas mudam com frequência: confira cada item na documentação oficial na hora de fazer.

## Passo 1: Publicar na Google Play

O Oscila já é um PWA instalável. Para a loja, ele é empacotado como um app Android que abre o site (Trusted Web Activity), sem reescrever o código.

- [x] Conta de desenvolvedor no Google Play Console (taxa única).
- [x] Empacotar o PWA como Android e assinar o pacote (pasta `android/`).
- [x] Criar o app no Play Console e fazer o primeiro envio no teste interno.
- [x] Enviar `oscila-0.1.0-envio3.aab` (na pasta "Oscila - Google Play" do Drive) no teste interno. O envio 2 fecha sozinho ao abrir, porque faltava declarar a tela `ManageDataLauncherActivity` no pacote. Corrigido e conferido num Android 13 emulado, e o app abriu no celular.
- [x] No pacote Android, deixar transparente o ícone da abertura do sistema (o ícone redondo que o Android mostra antes da abertura do Oscila). Na versão instalada pelo site, o manifesto traz um ícone para a tela inicial e uma imagem transparente, maior, para essa tela, e nenhum ícone `maskable`, que deixa um fio em círculo: o Chrome escolhe pelo tamanho (conferido no código do Chromium). O GitHub Pages guarda o manifesto por 10 minutos: só reinstale o app uns 15 minutos depois de publicar. Falta confirmar no celular.
- [x] Publicar o `.well-known/assetlinks.json`, que liga o app ao site, com os códigos da chave de assinatura do Play Console. Fica no repositório público `mmsps/mmsps.github.io`, que não pode ser apagado nem ficar privado. O Google já reconhece a ligação; falta confirmar no celular que o app abre em tela cheia.
- [x] Política de privacidade numa página pública, dizendo que o app não coleta dados e guarda tudo só no aparelho (`public/privacidade.html`, publicada em `mmsps.github.io/oscila/privacidade.html`).
- [ ] Formulário de segurança dos dados (Data safety): nenhum dado coletado nem compartilhado.
- [ ] Questionário de classificação indicativa, público-alvo e declaração de anúncios (nenhum).
- [ ] Ficha da loja: ícone 512 px, imagem de destaque, capturas de tela de celular, descrição curta e completa. Textos, imagens e respostas dos formulários prontos em `loja/`; falta enviar no Play Console.
- [ ] Revisar os textos contra as políticas de conteúdo: nenhuma afirmação de saúde ou científica (já é regra do CLAUDE.md).
- [ ] Teste fechado antes da produção, se a conta for pessoal e nova (a Google exige um número mínimo de testadores por alguns dias).

## Passo 2: Levar para o iOS

No iPhone, o Oscila já pode ser instalado pelo Safari em "Adicionar à Tela de Início". Para a App Store é preciso um app nativo por fora.

- [ ] Decidir: continuar só como PWA no iPhone ou publicar na App Store.
- [ ] Para a App Store: empacotar com um invólucro nativo (por exemplo Capacitor), o que exige um Mac com Xcode e a conta do Apple Developer Program (anual).
- [ ] Atender à diretriz de funcionalidade mínima da Apple: apps que só mostram um site costumam ser recusados, então vale usar recursos nativos (travar a tela na horizontal nos gráficos, manter a tela acesa, salvar PNG e PDF nos Arquivos).
- [ ] Rótulo de privacidade da App Store e a mesma política de privacidade do Passo 1.
- [ ] Testar no aparelho: tela cheia e orientação, tela acesa no treino, salvar PNG e PDF, modo avião.
