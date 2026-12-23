# Oscila

App para ensinar radiestesia com pêndulo a iniciantes: consagrar o pêndulo, treinar o sim e o não, e usar gráficos de radiestesia no celular, na horizontal. Projeto pessoal, feito por uma pessoa só.

## Stack
- Vite + React + TypeScript, PWA (vite-plugin-pwa), React Router
- Sem servidor: dados do usuário no localStorage
- Testes com Vitest
- Publicado no GitHub Pages

## Comandos
- npm run dev: rodar local
- npm run build: gerar a versão de produção
- npm test: rodar os testes

## Estrutura
- src/pages: uma pasta por tela
- src/components: componentes reutilizáveis
- src/content: textos e gráficos em JSON (consagracao.json, treino.json, graficos.json), com as traduções ao lado
- src/lib: regras e armazenamento

## Regras
- Interface em português do Brasil, inglês e espanhol, tom calmo e respeitoso. O português é o original; os outros idiomas são traduções dele.
- Idiomas: textos da interface em src/content/interface.ts; consagração e treino em consagracao.<idioma>.json e treino.<idioma>.json; textos dos gráficos nos dicionários src/content/traducoes/graficos.<idioma>.json. Ao mudar um texto em português, atualize as traduções.
- Depois de mudar graficos-circulares.json ou os dicionários, rode node scripts/desenhar-graficos.mjs para desenhar de novo os gráficos nos três idiomas.
- Pensado primeiro para celular. Gráficos em tela cheia, na horizontal.
- Hoje o instrumento é o pêndulo, mas as varinhas virão depois. Não amarre telas e dados só ao pêndulo: calibração e histórico guardam o instrumento.
- Os textos de consagração e treino vêm de src/content. Não invente nem mude esses textos.
- Não fazer afirmações científicas ou de saúde no app.
- Poucas dependências: pergunte antes de adicionar uma nova.
- Mudanças pequenas e focadas na tarefa pedida. Não refatore o que não foi pedido.
- No fim de cada tarefa: rode build e testes e dê um resumo curto do que mudou e do que testar.
- Há conversas em paralelo (computador e celular) no mesmo projeto. No início de cada tarefa e antes de publicar ou gerar pacote: busque a main no GitHub, veja os commits e pull requests recentes e parta dela. Se algo de outra conversa mudou o que está em andamento, avise. Não desfaça nem refaça o trabalho da outra conversa sem perguntar.
- Registre decisões e pendências no ROTEIRO.md: é por ele que uma conversa sabe o que a outra fez.
