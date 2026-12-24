# Roteiro

Passos combinados para o fim do projeto, depois que o app estiver completo.
As regras das lojas mudam com frequência: confira cada item na documentação oficial na hora de fazer.

## Editor de gráficos

- [x] Primeira versão (24/12/2026): em Gráficos, "Criar gráfico" monta um semicírculo de um anel, com nome, de 2 a 24 opções e cores. Fica só no aparelho (`oscila:meus-graficos`), abre em tela cheia e pode ser salvo em PNG e PDF, editado e excluído. A política de privacidade cita esses gráficos.
- [ ] Decidir se vale ter mais de um anel, gráfico circular e passar um gráfico para outro aparelho. Se houver troca de gráficos entre pessoas, rever a classificação indicativa da Play, que declara não haver partilha de conteúdo.
- [x] Alça “⠿” no lugar do botão ↑ (24/12/2026): arrasta com o dedo ou o mouse para mudar a ordem das opções. Pelo teclado, as setas para cima e para baixo na alça; pelo leitor de tela, um botão “Subir a opção” que só ele encontra.

## Passo 1: Publicar na Google Play

O Oscila já é um PWA instalável. Para a loja, ele é empacotado como um app Android que abre o site (Trusted Web Activity), sem reescrever o código.

- [x] Conta de desenvolvedor no Google Play Console (taxa única).
- [x] Empacotar o PWA como Android e assinar o pacote (pasta `android/`).
- [x] Criar o app no Play Console e fazer o primeiro envio no teste interno.
- [x] Enviar `oscila-0.1.0-envio3.aab` (na pasta "Oscila - Google Play" do Drive) no teste interno. O envio 2 fecha sozinho ao abrir, porque faltava declarar a tela `ManageDataLauncherActivity` no pacote. Corrigido no envio 3, que abre normalmente no celular.
- [x] No pacote Android, deixar transparente o ícone da abertura do sistema (o ícone redondo que o Android mostra antes da abertura do Oscila). Na versão instalada pelo site, o manifesto traz um ícone para a tela inicial e uma imagem transparente, maior, para essa tela, e nenhum ícone `maskable`, que deixa um fio em círculo: o Chrome escolhe pelo tamanho (conferido no código do Chromium). O GitHub Pages guarda o manifesto por 10 minutos: só reinstale o app uns 15 minutos depois de publicar. Falta confirmar no celular.
- [x] Abrir o app da Play sem a barra de endereços (confirmado no celular em 24/12/2026). O arquivo `.well-known/assetlinks.json`, que liga o app ao site, está publicado no repositório `mmsps.github.io`. Em 24/12/2026 entrou nele a chave `6D:7D:02:00…`, que assina o APK da Play e faltava: só com as duas chaves copiadas do Play Console, a barra aparecia. Não tire nenhuma das três.
- [x] Política de privacidade numa página pública, dizendo que o app não coleta dados e guarda tudo só no aparelho (`public/privacidade.html`, publicada em `mmsps.github.io/oscila/privacidade.html`).
- [ ] Formulário de segurança dos dados (Data safety): nenhum dado coletado nem compartilhado.
- [ ] Questionário de classificação indicativa, público-alvo e declaração de anúncios (nenhum).
- [ ] Ficha da loja: ícone 512 px, imagem de destaque, capturas de tela de celular, descrição curta e completa. Textos, imagens e respostas dos formulários prontos em `loja/`; falta enviar no Play Console. Até a primeira revisão do Google, a página da Play mostra `io.github.mmsps.oscila (unreviewed)` e o robozinho do Android; o app instalado já aparece com o nome e o ícone certos.
- [ ] Revisar os textos contra as políticas de conteúdo: nenhuma afirmação de saúde ou científica (já é regra do CLAUDE.md).
- [ ] Teste fechado antes da produção, se a conta for pessoal e nova (a Google exige um número mínimo de testadores por alguns dias).

## Passo 2: Levar para o iOS

No iPhone, o Oscila já pode ser instalado pelo Safari em "Adicionar à Tela de Início". Para a App Store é preciso um app nativo por fora.

- [ ] Decidir: continuar só como PWA no iPhone ou publicar na App Store.
- [ ] Para a App Store: empacotar com um invólucro nativo (por exemplo Capacitor), o que exige um Mac com Xcode e a conta do Apple Developer Program (anual).
- [ ] Atender à diretriz de funcionalidade mínima da Apple: apps que só mostram um site costumam ser recusados, então vale usar recursos nativos (travar a tela na horizontal nos gráficos, manter a tela acesa, salvar PNG e PDF nos Arquivos).
- [ ] Rótulo de privacidade da App Store e a mesma política de privacidade do Passo 1.
- [ ] Testar no aparelho: tela cheia e orientação, tela acesa no treino, salvar PNG e PDF, modo avião.
