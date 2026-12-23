# Lellume · Endereço alternativo

O GitHub Pages publica apenas a pasta `redirect` neste repositório. Ela encaminha os acessos de [lelume.pedro.tec.br](https://lelume.pedro.tec.br/) para [lellume.pedro.tec.br](https://lellume.pedro.tec.br/), preservando as opções de navegação e o produto selecionado na URL.

Faça as alterações no catálogo pelo [repositório principal](https://github.com/pedromello/lellume-catalogo). Para conferir o redirecionamento, execute `node --test tests/redirect.test.mjs`.

## Versão original do catálogo

Catálogo responsivo de ímãs, minicalendários e impressos personalizados. Cada produto abre uma conversa pelo WhatsApp com uma mensagem que inclui as escolhas do cliente.

## Desenvolvimento

O projeto usa React e Vite. Com Node.js 22 ou superior e npm, execute `npm ci` e `npm run dev`.

## Publicação e testes

Execute `npm run build` e depois `node --test tests/*.test.mjs` para testar a versão original localmente.

Para gerar uma versão portátil com as fotos, fontes e código incorporados, execute `node scripts/standalone.mjs` após a compilação. Abra o arquivo `Lellume.html` no navegador. O WhatsApp precisa de internet.

## Conteúdo

Edite o número e os textos em src/catalog.js. O rodapé de src/App.jsx mostra o telefone formatado. Pré-seleções são exemplos de orçamento e não garantem preços, prazos ou disponibilidade. O cliente revisa e envia a mensagem no WhatsApp. Fotos e artes são anexadas manualmente na conversa.

O pacote inclui as fontes Fredoka e Nunito e utiliza os arquivos licenciados dos ícones Phosphor. As imagens de produtos são ilustrativas. Conserve a autorização para quaisquer fotos pessoais.
