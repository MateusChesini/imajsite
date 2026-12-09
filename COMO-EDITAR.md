# Site IMAJ — como editar

Todo o conteúdo do site fica em **`js/content.js`**. Abra esse arquivo num editor de texto (Bloco de Notas funciona, mas o **VS Code** é melhor porque avisa quando falta uma vírgula), mude o que quiser, salve e recarregue a página.

## Ver o site no computador
- Rápido: dê dois cliques em `index.html`.
- Igual a um servidor de verdade: clique com o botão direito em `visualizar.ps1` → **Executar com o PowerShell**. Abre em `http://localhost:8080`.

## Estrutura de pastas
```
site-imaj/
├─ index.html          (esqueleto — não precisa mexer)
├─ js/content.js       ← TEXTOS, IMAGENS, CARDS: edite aqui
├─ js/app.js           (monta o site a partir do content.js)
├─ js/icons.js         (ícones)
├─ css/style.css       (visual; as cores da marca estão no topo)
└─ assets/img/
   ├─ logo/            logos da IMAJ (logo/icones: ícones da aba do navegador, gerados pelo
   │                   site-imaj-ferramentas\favicon.cs: favicon.exe logo.png assets\img\logo\icones)
   ├─ areas/           fotos das soluções
   ├─ projetos/        fotos dos projetos/cases
   └─ clientes/        logos de clientes
```

## Receitas

**Adicionar uma solução (card novo)** — em `solucoes: [ ... ]`, copie um bloco inteiro `{ ... },` e cole antes do `]`:
```js
{
  icone: "pintura",
  titulo: "Pintura Robotizada",
  texto: "Descrição curta.",
  itens: ["Item 1", "Item 2"],
  imagem: "assets/img/areas/pintura.jpg",   // ou "" sem foto
},
```

**Marcas de robôs** — a lista `marcas` no `content.js` (logo abaixo de `solucoes`). Os logos aparecem numa faixa que corre sozinha abaixo dos cards de soluções (em cinza, ganhando a cor original quando passam pelo centro ou quando o mouse passa por cima) e em branco no último passo da seção do robô 3D ("Marcas que atendemos"). O site faz o cinza, o branco e o equilíbrio de tamanho sozinho, então basta o logo original, sem margens sobrando em volta. Os arquivos ficam em `assets/marcas/`. Para incluir uma marca, coloque o logo nessa pasta (de preferência `.svg`, ou `.png` com fundo transparente) e acrescente uma linha na lista: `{ nome: "Nome da marca", logo: "assets/marcas/arquivo.svg" },`. Sem `logo`, aparece só o nome escrito. A ordem da lista é a ordem na tela.
**Serviços** — o bloco `servicos` no `content.js` (logo depois de `robotica`). Cada aba (Manutenção preventiva, Manutenção corretiva, Treinamento) tem um `resumo` e `grupos` (ícone, título e lista de itens); no treinamento são `tipos` (tipos de robô) e `topicos` (lista numerada). Para incluir um item, acrescente uma linha entre aspas na lista. Os cards "Serviços com Robô" e "Treinamento em Robótica" abrem a aba certa (`link: "#servicos/preventiva"` ou `"#servicos/treinamento"`).

**Células de solda em 3D (dentro do catálogo)** — as quatro células de solda têm um palco 3D logo abaixo dos destaques, na aba de cada uma. Ele ocupa a largura toda da tela, e cada passo é uma rolada do mouse. Os textos ficam em `modelo3d.passos`, dentro do bloco de cada célula no `content.js`. A ordem das animações é fixa para cada célula:
- **Célula 01** (`perfil: "c01"`, 5 passos): montagem → as duas estações e o ângulo de 110° → o robô soldando nas duas estações → cortina de luz, IHM e botoeiras → vista explodida.
- **Célula 02** (`perfil: "c02"`, 6 passos): montagem → as duas estações lado a lado, com o robô soldando → posicionador inclinando a peça → portas automáticas (a da estação em solda desce, a outra sobe para a troca da peça) → teto com as duas saídas de exaustão → vista explodida.
- **Célula 03** (`perfil: "c03"`, 6 passos): montagem → mesa giratória (o robô solda, se recolhe e a mesa gira 180°) → eixo externo inclinando a peça → cortina de luz na área de carga → teto com a saída de exaustão → vista explodida.
- **Célula 04** (`perfil: "c04"`, 6 passos): montagem → robô no centro, entre as estações → barreira móvel subindo e descendo, e as cortinas de luz → posicionador inclinando a peça → teto com as duas saídas de exaustão → vista explodida.

**Com ou sem teto:** as células 02, 03 e 04 são vendidas com ou sem teto. Com `teto: true` no `modelo3d`, o palco ganha os botões "Sem teto / Com teto". No passo do teto ele aparece sozinho, e na vista explodida sai sozinho. O modelo 3D da célula 01 não tem teto, por isso ela não tem os botões (a foto "Opção com teto fechado" fica nas vistas do catálogo).

O último passo de cada célula tem os botões "Solicitar orçamento" e "Baixar catálogo" (`botoes`). Com `download: true`, o link baixa o arquivo em vez de abrir. Para tirar o 3D de uma célula, apague o `modelo3d` dela.

- **Modelos:** `assets/3d/celula-01.glb` a `celula-04.glb`, de 3 a 5 MB cada. O programa `Downloads\site-imaj-ferramentas\celula.cs` prepara cada um a partir do arquivo original da célula, que tem de 12 a 33 MB:
  - tira a esfera de alcance do robô e os parafusos;
  - simplifica as peças mais detalhadas (os painéis com o logo IMAJ vazado ficam num grupo `logo`, sem simplificar, para as letras não sumirem);
  - marca em cada peça a posição dela, usada na montagem e na vista explodida;
  - separa as partes que se movem: robô, teto, mesa, posicionadores, barreiras e portas.
  As regras de cada célula estão em `celula-02.txt`, `celula-03.txt` e `celula-04.txt`, na mesma pasta. Para gerar de novo, use `celula.exe "arquivo original.glb" saida.glb celula-03.txt`, com o `celula.exe` compilado pelo `csc` do .NET Framework.
- **Cabos do robô:** mangueiras e cabos que passam de uma parte do braço para outra (por exemplo, do alimentador de arame até o tambor) ficam na lista `cabos` do perfil, em `js/celula3d.js`. Cada cabo é achado no modelo pelo centro da peça e acompanha o braço, dobrando no meio. Sem isso, o cabo fica parado no ar quando o robô se move.
- **Célula nova:** precisa passar pela mesma preparação. As medidas dos eixos do robô, as estações, os cabos e os movimentos ficam num perfil novo em `js/celula3d.js`, na lista `PERFIS`.
- **Fotos do catálogo:** `assets/img/celulas/celula-0X.jpg` (principal), `-teto.jpg` e `-superior.jpg` (vistas). O `site-imaj-ferramentas\recorte.cs` corta o fundo branco que sobra em volta de um render e reduz o tamanho: `recorte.exe render.jpg celula-02.jpg [margem %] [largura máxima]`.

**Seção do robô 3D (Manutenção e treinamento)** — os textos de cada passo ficam em `robotica.passos` no `content.js`. Cada passo é uma rolada do mouse, e as animações seguem esta ordem fixa:
1. Montagem do robô.
2. Scanner de diagnóstico.
3. Vista explodida com os pontos de manutenção.
4. Alarme no eixo 3, que é resolvido.
5. Peças abertas com a câmera girando em volta.
6. Volta de apresentação.

- **Cor do robô:** mude o número `0x1f6fd1` em `js/robo3d.js` (procure por "azul CRP").
- **Modelo:** `assets/3d/robo-crp.glb` foi preparado a partir do arquivo da CRP, com as peças separadas por eixo e comprimido de 10,6 MB para 5,8 MB. Por isso não dá para trocar só o arquivo: um robô novo precisa passar pela mesma preparação.
- **Precisa de internet e servidor:** o 3D carrega a biblioteca three.js da internet e só funciona com o site aberto num servidor (o visualizar.ps1 ou a hospedagem). Abrindo o `index.html` direto com dois cliques, a seção aparece só com os textos.

**Categorias de células (Solda, Paletização, Pick and Place...)** — ficam em `categoriasCelulas: [ ... ]` no `content.js`. Cada uma vira um botão grande no topo da seção, e a ordem da lista é a ordem no site.
- **Categoria nova:** copie um bloco e dê um `id` curto, sem acento (ex.: `"montagem"`). Preencha também `nome` e `icone`.
- **Categoria ainda sem células:** mostra o painel "Projeto sob medida", com o texto, os itens e a foto do bloco `emBreve`. As fotos atuais são provisórias.
- **Link direto para uma categoria:** `#celulas/paletizacao`. Funciona no menu, num card de solução (`link: "#celulas/paletizacao"`) ou no endereço do site.

**Adicionar uma célula** — as células ficam em `celulas: [ ... ]`. Coloque as imagens em `assets/img/celulas/`, copie um bloco inteiro de célula e troque os campos:
- `categoria`: o `id` da categoria, por exemplo `"paletizacao"`. Quando uma categoria ganha sua primeira célula, o painel "sob medida" some sozinho e aparecem as abas dos modelos.
- `codigo`, `nome` e `subtitulo`.
- `imagem`: a foto grande.
- `vistas`: as miniaturas, cada uma com legenda.
- `comoFunciona`.
- `destaques`: 6 itens, cada um com ícone.
- `especificacoes`: pares `["Nome", "Valor"]`.

O botão de orçamento de cada célula abre a caixa de orçamento já com o nome dela no assunto.

**Catálogo para download** — cada categoria pode ter seu próprio `catalogo`. Hoje só a de Solda tem: o PDF fica em `assets/catalogo/catalogo-imaj-celulas-de-solda.pdf`.
- **Atualizar o PDF:** substitua o arquivo mantendo o mesmo nome e ajuste `tamanho`.
- **Catálogo para outra categoria:** coloque o PDF na mesma pasta e copie o bloco `catalogo` para dentro dela.

**Adicionar um projeto** — salve a foto em `assets/img/projetos/` e acrescente em `projetos: [ ... ]`:
```js
{ titulo: "Nome do projeto", categoria: "Soldagem", texto: "O que foi feito e o resultado.", imagem: "assets/img/projetos/foto.jpg" },
```
Uma categoria nova vira botão de filtro sozinha.

**Adicionar cliente** — logo em `assets/img/clientes/` e:
```js
{ nome: "Cliente X", logo: "assets/img/clientes/cliente-x.png" },
```
A seção de clientes só aparece quando houver pelo menos um.

**Slides do banner** — em `slides: [ ... ]`, cada bloco é um slide em tela cheia (etiqueta, título, texto, foto, botão). Copie um bloco para criar mais um. Fotos de banner: deitadas, ~1920 px de largura.
**Destaque "Projetos especiais"** — o bloco `bannerDestaque` (logo abaixo de `slides`) é a faixa que aparece no alto do texto de todos os slides do banner. O clique abre a caixa de orçamento com o assunto de `orcamento`. Para tirar, apague o bloco.

**Barra de atalhos de baixo** — mostra as primeiras soluções da lista; a quantidade fica em `atalhos: 5`. A ordem da lista `solucoes` define quais aparecem.

**Vídeo institucional** — em `destaque`, cole o link do YouTube em `video: "..."` e aparece o botão de play.

**Esconder uma seção** — deixe a lista vazia: `numeros: []`, `projetos: []`, `segmentos: []`, `clientes: []`.

**Fotos provisórias** — as fotos atuais vêm do banco gratuito Unsplash (marcadas `// FOTO PROVISÓRIA`) e são carregadas da internet. Troque pelas fotos reais da IMAJ salvas em `assets/img/`.

**Trocar cores** — topo do `css/style.css` (`--azul`, `--vermelho`...).

## Formulário de orçamento
Todo botão "Solicitar orçamento" abre a mesma caixa. A seção de contato, no fim da página, mostra só telefone, WhatsApp, e-mail e endereço, sem formulário. Para criar um botão novo em qualquer lugar, use `data-orcamento="assunto"`: o assunto já vem preenchido.

Textos da caixa: `orcamento` no `content.js`. Para onde vão os dados: campo `envio`.

**Como está hoje: FormSubmit** (`envio: "https://formsubmit.co/ajax/atendimento@imajautomacao.com.br"`). É gratuito e não precisa de servidor. Cada pedido chega como e-mail em atendimento@imajautomacao.com.br, com os dados numa tabela e o assunto "Solicitação de orçamento — ...". Responder ao e-mail responde direto ao cliente.

**Ativação (uma vez só):** o primeiro envio não entrega o pedido. Em vez disso, o FormSubmit manda para atendimento@ um e-mail "Activate Form". Clique no botão de ativação e, a partir daí, os pedidos chegam normalmente. Faça esse primeiro envio você mesmo, como teste, de preferência já no site publicado. Se cair no spam, marque como "não é spam".

**Esconder o e-mail no código (opcional):** depois de ativado, o e-mail de confirmação traz um endereço aleatório (algo como `formsubmit.co/el/xxxxxx`). Troque o e-mail no `envio` por esse código: `https://formsubmit.co/ajax/xxxxxx`. Isso evita que robôs leiam o endereço no código do site.

**Outras opções:**
- `envio: ""` abre o programa de e-mail da pessoa com tudo preenchido.
- `envio: "enviar.php"` serve para uma hospedagem própria com PHP.

O formulário já tem verificação de conta (anti-robô) e campo invisível contra spam.

## Dicas para fotos
- JPG ou WEBP, até ~1600 px de largura e menos de 400 KB (use squoosh.app para comprimir).
- Nomes sem espaço nem acento: `celula-solda-01.jpg`.
- Projetos ficam melhores em formato 4:3 (deitado).

## Pendências antes de publicar
Contatos já preenchidos com os dados do catálogo. Os destaques do "Sobre" (lista `numeros`) aceitam um número (`valor`, `prefixo`, `sufixo`) ou só um título curto (`titulo`); hoje só os 15 anos de experiência são número. A seção de projetos está escondida (`mostrarProjetos: false` no `content.js`); para ela voltar, troque para `true` e preencha os projetos marcados com `// TROCAR`. Fotos marcadas `// FOTO PROVISÓRIA` são do Unsplash.

## Publicar
É um site estático (só arquivos), então serve em qualquer hospedagem: a do domínio (via FTP, enviando a pasta toda), Netlify, Vercel ou GitHub Pages (grátis).

**Na Vercel (a escolhida):** a pasta já tem o `vercel.json` (guarda as fotos e os modelos 3D em cache por um dia, para o site abrir mais rápido na segunda visita) e o `.vercelignore` (não publica este guia nem o `visualizar.ps1`). Não precisa de configuração de build: na Vercel, o "Framework Preset" é **Other** e a pasta raiz é a própria `site-imaj`.
- **Pelo GitHub (recomendado):** a pasta vira um repositório no GitHub e o projeto é importado na Vercel. Cada alteração enviada ao GitHub publica o site de novo sozinha.
- **Pela linha de comando:** com o Node.js instalado, `npx vercel` dentro da pasta publica direto, sem GitHub.
- **Plano:** o plano grátis (Hobby) da Vercel é só para uso pessoal, sem fins comerciais. Para o site da empresa, o certo é o plano Pro.
- **Domínio:** em Settings → Domains do projeto, adicione o domínio da IMAJ e copie no registro do domínio (Registro.br ou outro) os apontamentos que a Vercel mostrar.
- **Depois de publicar:** faça o primeiro envio do formulário de orçamento como teste, para ativar o FormSubmit (veja "Formulário de orçamento").
