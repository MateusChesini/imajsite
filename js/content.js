/* =====================================================================
   CONTEÚDO DO SITE IMAJ — EDITE AQUI
   ---------------------------------------------------------------------
   Tudo o que aparece no site vem deste arquivo. Para mudar um texto,
   trocar uma imagem ou adicionar um card novo, edite só este arquivo
   e recarregue a página. Não precisa mexer no HTML nem no CSS.

   Regras rápidas:
   - Textos ficam entre aspas "assim". Se precisar de aspas dentro, use 'assim'.
   - Cada item de lista termina com vírgula.
   - Imagens: coloque o arquivo em assets/img/... e escreva o caminho,
     ex.: imagem: "assets/img/areas/solda.jpg"
   - As fotos que estão agora são do banco gratuito Unsplash, só para o
     rascunho (marcadas com // FOTO PROVISÓRIA). Troque pelas fotos da IMAJ.
   - Ícones disponíveis: robo, solda, engrenagem, visao, clp, raio,
     escudo, chave, grafico, cubo, esteira, codigo, pintura, palete,
     painel, nuvem.
   - Itens marcados com  // TROCAR  são exemplos: substitua pelos reais.
   ===================================================================== */

window.SITE = {

  /* ---------- EMPRESA E CONTATOS ---------- */
  empresa: {
    nome: "IMAJ Automação e Robótica",
    logo: "assets/img/logo/logo-imaj.png",
    logoEscuro: "assets/img/logo/logo-imaj-branco.png",  // logo para fundos escuros (topo, menu e rodapé)
    slogan: "Especialistas em automação e robótica industrial",
    telefone: "(54) 99192-2241",
    whatsapp: "5554991922241",                             // só números, com 55 + DDD
    email: "atendimento@imajautomacao.com.br",
    endereco: "Rua Sylvio Chesini, 72 — Bairro Chácaras, Garibaldi/RS",
    site: "imajautomacao.com.br",
    horario: "Seg a Sex, 8h às 18h",
    mapa: "",  // opcional: link "incorporar" do Google Maps (src do iframe)
    redes: {
      instagram: "",   // ex.: "https://instagram.com/imaj"
      linkedin: "",
      youtube: "",
      facebook: "",
    },
  },

  /* ---------- MENU (abre em tela cheia pelo botão redondo) ---------- */
  menu: [
    { texto: "Início",            link: "#inicio" },
    { texto: "Soluções",          link: "#solucoes" },
    { texto: "Células Robotizadas", link: "#celulas" },
    { texto: "Serviços",          link: "#servicos" },
    { texto: "Sobre a IMAJ",      link: "#sobre" },
    { texto: "Projetos",          link: "#projetos" },
    { texto: "Como trabalhamos",  link: "#processo" },
    { texto: "Fale com a IMAJ",   link: "#contato" },
  ],

  /* Cartão com foto que aparece dentro do menu */
  menuDestaque: {
    etiqueta: "Catálogo",
    titulo: "Células de solda robotizada",
    botao: "Ver as células",
    link: "#celulas",
    imagem: "assets/img/celulas/capa-solda.jpg",
  },

  /* ---------- BANNER (slides em tela cheia) ----------
     Cada slide: etiqueta, título, texto, foto e botão.
     Para mais um slide, copie um bloco { ... }. */
  slides: [
    {
      etiqueta: "Nossas soluções",
      titulo: "Células Robotizadas",
      texto: "Projetos completos e personalizados, com um ou mais robôs integrados à sua linha de produção.",
      imagem: "https://images.unsplash.com/photo-1647427060118-4911c9821b82?auto=format&fit=crop&w=1920&q=70", // FOTO PROVISÓRIA
      botao: { texto: "Conheça as soluções", link: "#solucoes" },
    },
    {
      etiqueta: "Nossas soluções",
      titulo: "Automação de Máquinas e Linhas",
      texto: "CLP, IHM, acionamentos, esteiras e supervisório — da máquina isolada à linha inteira.",
      imagem: "https://images.unsplash.com/photo-1717386255773-1e3037c81788?auto=format&fit=crop&w=3840&q=80", // FOTO PROVISÓRIA
      botao: { texto: "Saiba mais", link: "#solucoes" },
    },
    {
      etiqueta: "Manutenção e treinamento",
      titulo: "Seus robôs sempre produzindo",
      texto: "Manutenção preventiva e corretiva e treinamento de equipes para Yaskawa, KUKA, ABB, FANUC, Epson, CRP, Borunte e Inovance.",
      imagem: "https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?auto=format&fit=crop&w=1920&q=70", // FOTO PROVISÓRIA
      botao: { texto: "Saiba mais", link: "#solucoes" },
    },
  ],

  /* Destaque fixo no topo do banner (aparece em todos os slides). O clique abre a caixa de
     orçamento com o assunto abaixo. Para tirar, apague o bloco inteiro. */
  bannerDestaque: {
    titulo: "Projetos especiais",
    texto: "Desenvolvemos soluções sob medida, de acordo com a necessidade da sua produção.",
    orcamento: "Projeto especial sob medida",
  },

  /* ---------- SOLUÇÕES / ÁREAS DE ATUAÇÃO ----------
     Aparecem no carrossel de cards e na barra de atalhos ("atalho" troca o nome só na barra).
     O botão "+" de cada card abre os detalhes (texto e itens).
     Para adicionar uma nova área, copie um bloco { ... }. */
  solucoes: [
    {
      icone: "robo",
      titulo: "Células Robotizadas",
      texto: "Células de solda, paletização, pick and place e alimentação de máquinas, projetadas e integradas pela IMAJ.",
      itens: ["Solda robotizada", "Paletização e pick and place", "Carga e descarga de máquinas"],
      imagem: "https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?auto=format&fit=crop&w=900&q=70", // FOTO PROVISÓRIA
      link: "#celulas",   // opcional: em vez de abrir os detalhes, leva para esta seção
    },
    {
      icone: "chave",
      titulo: "Serviços com Robô",
      texto: "Manutenção preventiva e corretiva de robôs industriais, com atendimento em campo e remoto para reduzir paradas de produção.",
      itens: ["Manutenção preventiva programada", "Manutenção corretiva e diagnóstico de falhas", "Backup, troca de baterias e lubrificação", "Atendimento em campo e remoto"],
      imagem: "https://images.unsplash.com/photo-1660330589693-99889d60181e?auto=format&fit=crop&w=900&q=70", // FOTO PROVISÓRIA
      marcas: true,       // mostra a lista de marcas (veja "marcas" logo abaixo)
      link: "#servicos/preventiva",
    },
    {
      icone: "capelo",
      titulo: "Treinamento em Robótica",
      texto: "Treinamentos práticos de operação, programação e manutenção de robôs industriais para operadores, programadores e equipes de manutenção.",
      itens: ["Operação e segurança", "Programação básica e avançada", "Manutenção de primeiro nível", "Turmas na sua fábrica, no seu robô"],
      imagem: "https://images.unsplash.com/photo-1658219377461-956189f62c71?auto=format&fit=crop&w=900&q=70", // FOTO PROVISÓRIA
      marcas: true,
      link: "#servicos/treinamento",
    },
    {
      icone: "clp",
      titulo: "Automação de Máquinas",
      texto: "Desenvolvimento de software de CLP, IHM e acionamentos para máquinas novas e existentes.",
      itens: ["Programação de CLP e IHM", "Servoacionamentos e inversores", "Sistemas supervisórios"],
      imagem: "https://images.unsplash.com/photo-1717386255773-a456c611dc4e?auto=format&fit=crop&w=900&q=70", // FOTO PROVISÓRIA
    },
    {
      icone: "grafico",
      titulo: "Indústria 4.0 e Dados",
      texto: "Coleta de dados de produção, indicadores de OEE e integração da fábrica com o sistema de gestão.",
      itens: ["Monitoramento de OEE", "Rastreabilidade", "Integração com ERP/MES"],
      imagem: "https://images.unsplash.com/photo-1781330173666-11f8818d6eb2?auto=format&fit=crop&w=900&q=70", // FOTO PROVISÓRIA
    },
  ],

  /* Marcas de robôs com que a IMAJ trabalha (manutenção e treinamento).
     Aparecem numa faixa abaixo das soluções, dentro dos detalhes das soluções com  marcas: true
     e no último passo da seção do robô 3D.
     Cada marca: nome (texto alternativo) e logo (arquivo em assets/marcas, de preferência .svg ou .png
     com fundo transparente). Sem logo, aparece só o nome. */
  marcasTitulo: "Marcas de robôs que atendemos",
  marcas: [
    { nome: "Yaskawa Motoman", logo: "assets/marcas/yaskawa.svg" },
    { nome: "KUKA",            logo: "assets/marcas/kuka.svg" },
    { nome: "ABB",             logo: "assets/marcas/abb.svg" },
    { nome: "FANUC",           logo: "assets/marcas/fanuc.svg" },
    { nome: "Epson",           logo: "assets/marcas/epson.svg" },
    { nome: "CRP (Crobotp)",   logo: "assets/marcas/crobotp.svg" },
    { nome: "Borunte",         logo: "assets/marcas/borunte.svg" },
    { nome: "Inovance",        logo: "assets/marcas/inovance.svg" }
  ],

  /* Quantas soluções aparecem na barra de atalhos de baixo (as primeiras da lista) */
  atalhos: 5,

  /* ---------- CÉLULAS ROBOTIZADAS (por categoria) ----------
     "categoriasCelulas": as abas grandes (Solda, Paletização...). A ordem aqui é a ordem no site.
       Para criar uma categoria nova, copie um bloco { ... } e dê um "id" curto, sem acento.
       Categoria sem células mostra o painel "emBreve" (texto, itens e foto).
       oculta: true esconde a categoria do site sem apagar nada (apague a linha para voltar).
       "catalogo" é opcional: se existir, aparece a faixa para baixar o PDF.
     "celulas": cada célula diz a qual categoria pertence em  categoria: "solda".
       Para adicionar uma célula, copie um bloco { ... } inteiro e troque os dados e as imagens.
       "vistas": fotos menores que aparecem como miniaturas (clique troca a foto grande).
       "modelo3d" (opcional): a célula em 3D, logo abaixo dos destaques. Cada passo é uma "rolada".
         A ordem das animações é fixa para cada célula (perfil "c01", "c03" ou "c04", no js/celula3d.js);
         aqui você troca só os textos. teto: true mostra os botões "Sem teto / Com teto".
         "botoes" (opcional): orcamento: "assunto" abre a caixa de orçamento; link: "..." abre um endereço
         (download: true baixa o arquivo).
     Ícones extras para os destaques: ciclo, porta, troca, gira, teto, barreira. */
  celulasIntro: {
    etiqueta: "Catálogo de produtos",
    titulo: "",   // deixe vazio para não mostrar título
    texto: "",
  },
  categoriasCelulas: [
    {
      id: "solda",
      nome: "Células de Solda",
      icone: "solda",
      // Catálogo para download. Para atualizar, substitua o PDF nesta pasta mantendo o mesmo nome.
      catalogo: {
        arquivo: "assets/catalogo/catalogo-imaj-celulas-de-solda.pdf",
        nomeArquivo: "Catalogo IMAJ - Celulas de Solda.pdf",
        tamanho: "PDF · 6,4 MB",
        titulo: "Catálogo completo de células de solda",
        texto: "Todas as células, vistas, especificações técnicas e equipamentos em um só arquivo.",
        capa: "assets/img/celulas/capa-solda.jpg",
      },
    },
    {
      id: "paletizacao",
      oculta: true,   // projeto em desenvolvimento: apague esta linha para voltar a mostrar
      nome: "Paletização",
      icone: "palete",
      emBreve: {
        titulo: "Células de paletização",
        texto: "Paletização robotizada de caixas, sacarias e fardos no fim de linha, com padrões de empilhamento configuráveis e troca de pallet sem parar a produção.",
        itens: ["Caixas, sacos e fardos", "Garras a vácuo, de dedos ou mistas", "Uma ou duas linhas por robô", "Troca de padrão pela IHM"],
        imagem: "https://images.unsplash.com/photo-1735494033199-cb0b52275d6e?auto=format&fit=crop&w=1200&q=70", // FOTO PROVISÓRIA
      },
    },
    {
      id: "pick-and-place",
      oculta: true,   // projeto em desenvolvimento: apague esta linha para voltar a mostrar
      nome: "Pick and Place",
      icone: "cubo",
      emBreve: {
        titulo: "Células de pick and place",
        texto: "Separação, transferência e organização de peças em alta velocidade, com visão computacional para localizar peças soltas na esteira ou na caixa.",
        itens: ["Robôs SCARA, delta ou 6 eixos", "Visão 2D e 3D", "Rastreamento de esteira", "Alimentação de embaladoras e bandejas"],
        imagem: "https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?auto=format&fit=crop&w=1200&q=70", // FOTO PROVISÓRIA
      },
    },
    {
      id: "alimentacao",
      oculta: true,   // projeto em desenvolvimento: apague esta linha para voltar a mostrar
      nome: "Alimentação de Máquinas",
      icone: "clp",
      emBreve: {
        titulo: "Células de alimentação de máquinas",
        texto: "O robô carrega e descarrega tornos, centros de usinagem, prensas e injetoras, liberando o operador e mantendo a máquina produzindo o turno inteiro.",
        itens: ["Tornos e centros de usinagem", "Prensas e dobradeiras", "Injetoras", "Gavetas e magazines de peças"],
        imagem: "https://images.unsplash.com/photo-1717386255773-a456c611dc4e?auto=format&fit=crop&w=1200&q=70", // FOTO PROVISÓRIA
      },
    },
  ],
  celulas: [
    {
      categoria: "solda",
      codigo: "Célula 01",
      nome: "MODWELDING 110 1R6",
      subtitulo: "Duas estações de trabalho · Robô e fonte de solda CRP",
      imagem: "assets/img/celulas/celula-01.jpg",
      vistas: [
        { imagem: "assets/img/celulas/celula-01-teto.jpg",     legenda: "Opção com teto fechado" },
        { imagem: "assets/img/celulas/celula-01-superior.jpg", legenda: "Vista superior" },
      ],
      comoFunciona: "O robô fica no centro, entre duas estações dispostas em um ângulo de 110º em relação ao robô. Enquanto ele solda em uma estação, o operador descarrega e prepara a outra, protegido pela cortina de luz e portas automáticas. Assim o robô passa de uma peça para a outra sem ficar esperando.",
      destaques: [
        { icone: "ciclo",  titulo: "Produção contínua",     texto: "O operador carrega uma estação enquanto o robô solda na outra." },
        { icone: "cubo",   titulo: "Mesa fixa ou rotativa", texto: "As duas estações são configuradas conforme a peça do cliente." },
        { icone: "porta",  titulo: "Portas automáticas",    texto: "Isolam o operador do arco e das faíscas durante a solda." },
        { icone: "painel", titulo: "Painel e gás externos", texto: "Painel elétrico e cilindro fora da cabine, com acesso fácil." },
        { icone: "codigo", titulo: "Programação familiar",  texto: "Linguagem semelhante à Yaskawa, simples para quem já opera robôs." },
        { icone: "troca",  titulo: "Outras marcas de robô", texto: "A troca da marca do robô pode ser analisada sob consulta." },
      ],
      especificacoes: [
        ["Robô", "CRP RH14-06-W"],
        ["Área de soldagem (por estação)", "C: 1000 · L: 800 mm"],
        ["Dimensões da célula", "C: 3700 · L: 2500 · A: 2000 mm"],
        ["Segurança", "NR10 e NR12"],
        ["Comando", "IHM central · botoeiras por estação · teach pendant"],
      ],
      modelo3d: {
        arquivo: "assets/3d/celula-01.glb",
        perfil: "c01",   // 1 montagem · 2 estações a 110° · 3 o robô soldando · 4 cortina de luz · 5 vista explodida
        etiqueta: "Célula 01 em 3D",
        passos: [
          {
            titulo: "MODWELDING 110 1R6",
            texto: "Célula de solda robotizada com duas estações de trabalho, robô e fonte de solda CRP. Role a página para ver como ela funciona.",
            itens: ["C 3700 · L 2500 · A 2000 mm", "Robô CRP RH14-06-W", "Segurança NR10 e NR12"],
          },
          {
            titulo: "Duas estações a 110°",
            texto: "O robô fica no centro, entre duas estações dispostas em um ângulo de 110º em relação a ele. Cada estação tem área de soldagem de 1000 × 800 mm.",
          },
          {
            titulo: "Produção contínua",
            texto: "Enquanto o robô solda em uma estação, o operador descarrega e prepara a outra. Assim o robô passa de uma peça para a outra sem ficar esperando.",
          },
          {
            titulo: "Operador protegido",
            texto: "Cortina de luz e portas automáticas isolam o operador do arco e das faíscas durante a solda.",
            itens: ["Cortina de luz em cada estação", "IHM central e botoeiras por estação", "Teach pendant"],
          },
          {
            titulo: "Tudo à mão",
            texto: "Painel elétrico e cilindro de gás ficam do lado de fora da cabine, com acesso fácil.",
            botoes: [
              { texto: "Solicitar orçamento", orcamento: "Célula 01 — MODWELDING 110 1R6" },
              { texto: "Baixar catálogo", link: "assets/catalogo/catalogo-imaj-celulas-de-solda.pdf", download: true },
            ],
          },
        ],
      },
    },
    {
      categoria: "solda",
      codigo: "Célula 02",
      nome: "MODWELDING COMPACT 2P 1R6",
      subtitulo: "Duas estações com posicionador · Robô e fonte CRP",
      imagem: "assets/img/celulas/celula-02.jpg",
      vistas: [
        { imagem: "assets/img/celulas/celula-02-teto.jpg",     legenda: "Opção com teto fechado" },
        { imagem: "assets/img/celulas/celula-02-superior.jpg", legenda: "Vista superior" },
      ],
      comoFunciona: "O robô fica ao fundo da cabine e atende duas estações lado a lado. Cada estação tem um posicionador, que gira a peça para deixar a solda na melhor posição, e uma porta automática que se fecha durante o ciclo. Enquanto o robô solda atrás de uma porta, o operador carrega a outra estação.",
      destaques: [
        { icone: "ciclo",  titulo: "Produção contínua",     texto: "O operador carrega uma estação enquanto o robô solda na outra." },
        { icone: "gira",   titulo: "Posicionador de peça",  texto: "Gira a peça para o robô alcançar todos os cordões, com dois eixos externos por estação." },
        { icone: "porta",  titulo: "Portas automáticas",    texto: "Isolam o operador do arco e das faíscas durante a solda." },
        { icone: "painel", titulo: "Painel e gás externos", texto: "Painel elétrico e cilindro fora da cabine, com acesso fácil." },
        { icone: "codigo", titulo: "Programação familiar",  texto: "Linguagem semelhante à Yaskawa, simples para quem já opera robôs." },
        { icone: "troca",  titulo: "Outras marcas de robô", texto: "A troca da marca do robô pode ser analisada sob consulta." },
      ],
      especificacoes: [
        ["Robô", "CRP RH14-06-W"],
        ["Área de soldagem (por estação)", "C: 700 · L: 550 mm"],
        ["Dimensões da célula", "C: 2900 · L: 2300 · A: 2200 mm"],
        ["Segurança", "NR10 e NR12"],
        ["Comando", "IHM central · botoeiras por estação · teach pendant"],
      ],
      modelo3d: {
        arquivo: "assets/3d/celula-02.glb",
        perfil: "c02",   // 1 montagem · 2 duas estações · 3 posicionador · 4 portas automáticas · 5 teto · 6 vista explodida
        etiqueta: "Célula 02 em 3D",
        teto: true,
        passos: [
          {
            titulo: "MODWELDING COMPACT 2P 1R6",
            texto: "Célula de solda robotizada compacta com duas estações, posicionador de peça, robô e fonte de solda CRP. Role a página para ver como ela funciona.",
            itens: ["C 2900 · L 2300 · A 2200 mm", "Robô CRP RH14-06-W", "Segurança NR10 e NR12"],
          },
          {
            titulo: "Duas estações lado a lado",
            texto: "O robô fica ao fundo da cabine e atende as duas estações. Enquanto ele solda em uma, o operador carrega a outra. Cada estação tem área de soldagem de 700 × 550 mm.",
          },
          {
            titulo: "Posicionador de peça",
            texto: "Em cada estação, um posicionador gira a peça para deixar a solda na melhor posição e o robô alcançar todos os cordões.",
          },
          {
            titulo: "Portas automáticas",
            texto: "A porta da estação em solda se fecha durante o ciclo e isola o operador do arco e das faíscas. A outra se abre para a troca da peça.",
            itens: ["Uma porta automática por estação", "IHM central e botoeiras por estação", "Teach pendant"],
          },
          {
            titulo: "Com ou sem teto",
            texto: "A célula é vendida com ou sem teto. Fechada por cima, ela tem saída para a exaustão dos fumos de solda. Use os botões Sem teto e Com teto para comparar.",
          },
          {
            titulo: "Painel e gás do lado de fora",
            texto: "Painel elétrico e cilindro de gás ficam fora da cabine, com acesso fácil.",
            botoes: [
              { texto: "Solicitar orçamento", orcamento: "Célula 02 — MODWELDING COMPACT 2P 1R6" },
              { texto: "Baixar catálogo", link: "assets/catalogo/catalogo-imaj-celulas-de-solda.pdf", download: true },
            ],
          },
        ],
      },
    },
    {
      categoria: "solda",
      codigo: "Célula 03",
      nome: "MODWELDING 2P 1R6",
      subtitulo: "Mesa giratória · Robô e fonte CRP",
      imagem: "assets/img/celulas/celula-03.jpg",
      vistas: [
        { imagem: "assets/img/celulas/celula-03-teto.jpg",     legenda: "Opção com teto fechado" },
        { imagem: "assets/img/celulas/celula-03-superior.jpg", legenda: "Vista superior" },
      ],
      comoFunciona: "O operador trabalha sempre do lado de fora da cabine, na área de carga protegida por cortina de luz. A mesa gira e troca as duas estações de lugar: enquanto o robô solda de um lado, o operador carrega o outro. Em cada estação, um eixo externo gira a peça para deixar a solda na melhor posição.",
      destaques: [
        { icone: "ciclo",  titulo: "Mesa giratória",            texto: "Troca as estações de lugar: o robô solda de um lado e o operador carrega o outro." },
        { icone: "gira",   titulo: "Eixo externo por estação",  texto: "Gira a peça para o robô alcançar todos os cordões." },
        { icone: "teto",   titulo: "Opção de teto fechado",     texto: "Cabine fechada por cima, com saída para exaustão dos fumos." },
        { icone: "painel", titulo: "Painel e fonte externos",   texto: "Painel elétrico e fonte de solda fora da cabine, com acesso fácil." },
        { icone: "codigo", titulo: "Programação familiar",      texto: "Linguagem semelhante à Yaskawa, simples para quem já opera robôs." },
        { icone: "troca",  titulo: "Outras marcas de robô",     texto: "A troca da marca do robô pode ser analisada sob consulta." },
      ],
      especificacoes: [
        ["Robô", "CRP RH21B-06-W"],
        ["Área de soldagem (por estação)", "C: 2200 · L: 1000 mm"],
        ["Dimensões da célula", "C: 5100 · L: 4000 · A: 2000 mm (com teto A: 2720 mm)"],
        ["Segurança", "NR10 e NR12"],
        ["Comando", "Botoeiras na área de carga · teach pendant"],
      ],
      modelo3d: {
        arquivo: "assets/3d/celula-03.glb",
        perfil: "c03",   // 1 montagem · 2 mesa giratória · 3 eixo externo · 4 cortina de luz · 5 teto · 6 vista explodida
        etiqueta: "Célula 03 em 3D",
        teto: true,
        passos: [
          {
            titulo: "MODWELDING 2P 1R6",
            texto: "Célula de solda robotizada com mesa giratória, eixo externo em cada estação, robô e fonte de solda CRP. Role a página para ver como ela funciona.",
            itens: ["C 5100 · L 4000 · A 2000 mm", "Robô CRP RH21B-06-W", "Segurança NR10 e NR12"],
          },
          {
            titulo: "Mesa giratória",
            texto: "A mesa gira e troca as duas estações de lugar: enquanto o robô solda de um lado, o operador carrega o outro. Cada estação tem área de soldagem de 2200 × 1000 mm.",
          },
          {
            titulo: "Eixo externo por estação",
            texto: "Em cada estação, um eixo externo gira a peça para deixar a solda na melhor posição e o robô alcançar todos os cordões.",
          },
          {
            titulo: "Operador do lado de fora",
            texto: "O operador trabalha sempre do lado de fora da cabine, na área de carga protegida por cortina de luz.",
            itens: ["Cortina de luz na área de carga", "Botoeiras na área de carga", "Teach pendant"],
          },
          {
            titulo: "Com ou sem teto",
            texto: "A célula é vendida com ou sem teto. Fechada por cima, ela tem saída para a exaustão dos fumos de solda. Use os botões Sem teto e Com teto para comparar.",
            itens: ["Sem teto: A 2000 mm", "Com teto: A 2720 mm"],
          },
          {
            titulo: "Painel e fonte do lado de fora",
            texto: "Painel elétrico e fonte de solda ficam fora da cabine, com acesso fácil.",
            botoes: [
              { texto: "Solicitar orçamento", orcamento: "Célula 03 — MODWELDING 2P 1R6" },
              { texto: "Baixar catálogo", link: "assets/catalogo/catalogo-imaj-celulas-de-solda.pdf", download: true },
            ],
          },
        ],
      },
    },
    {
      categoria: "solda",
      codigo: "Célula 04",
      nome: "MODWELDING 2P 1R6",
      subtitulo: "Robô no centro · Duas estações com posicionador · Fonte CRP",
      imagem: "assets/img/celulas/celula-04.jpg",
      vistas: [
        { imagem: "assets/img/celulas/celula-04-teto.jpg",     legenda: "Opção com teto fechado" },
        { imagem: "assets/img/celulas/celula-04-superior.jpg", legenda: "Vista superior" },
      ],
      comoFunciona: "O robô fica no centro da cabine, entre duas estações com posicionador. Quando ele começa a soldar em uma estação, uma barreira sobe atrás dele e isola a outra, onde o operador descarrega e carrega a próxima peça com segurança. Assim o robô passa de um lado para o outro sem ficar esperando.",
      destaques: [
        { icone: "barreira", titulo: "Barreira móvel",          texto: "Sobe atrás do robô e isola a estação em que o operador está trabalhando." },
        { icone: "gira",     titulo: "Posicionador por estação", texto: "Gira a peça para o robô alcançar todos os cordões." },
        { icone: "teto",     titulo: "Opção de teto fechado",   texto: "Cabine fechada por cima, com saídas para exaustão dos fumos." },
        { icone: "painel",   titulo: "Painel e fonte externos", texto: "Painel elétrico e fonte de solda fora da cabine, com acesso fácil." },
        { icone: "codigo",   titulo: "Programação familiar",    texto: "Linguagem semelhante à Yaskawa, simples para quem já opera robôs." },
        { icone: "troca",    titulo: "Outras marcas de robô",   texto: "A troca da marca do robô pode ser analisada sob consulta." },
      ],
      especificacoes: [
        ["Robô", "CRP RH21B-06-W"],
        ["Área de soldagem (por estação)", "C: 2500 · L: 1100 mm"],
        ["Dimensões da célula", "C: 4750 · L: 3350 · A: 2125 mm (com teto A: 3125 mm)"],
        ["Segurança", "NR10 e NR12"],
        ["Comando", "Botoeiras na área de carga · teach pendant"],
      ],
      modelo3d: {
        arquivo: "assets/3d/celula-04.glb",
        perfil: "c04",   // 1 montagem · 2 robô no centro · 3 barreira móvel · 4 posicionador · 5 teto · 6 vista explodida
        etiqueta: "Célula 04 em 3D",
        teto: true,
        passos: [
          {
            titulo: "MODWELDING 2P 1R6",
            texto: "Célula de solda robotizada com o robô no centro, duas estações com posicionador e fonte de solda CRP. Role a página para ver como ela funciona.",
            itens: ["C 4750 · L 3350 · A 2125 mm", "Robô CRP RH21B-06-W", "Segurança NR10 e NR12"],
          },
          {
            titulo: "Robô no centro",
            texto: "O robô fica no centro da cabine, entre duas estações com posicionador, e passa de um lado para o outro sem ficar esperando. Cada estação tem área de soldagem de 2500 × 1100 mm.",
          },
          {
            titulo: "Barreira móvel",
            texto: "Quando o robô começa a soldar em uma estação, uma barreira sobe atrás dele e isola a outra, onde o operador descarrega e carrega a próxima peça com segurança.",
            itens: ["Barreira entre as estações", "Cortina de luz nas aberturas", "Botoeiras na área de carga"],
          },
          {
            titulo: "Posicionador por estação",
            texto: "O posicionador gira a peça para deixar a solda na melhor posição e o robô alcançar todos os cordões.",
          },
          {
            titulo: "Com ou sem teto",
            texto: "A célula é vendida com ou sem teto. Fechada por cima, ela tem saídas para a exaustão dos fumos de solda. Use os botões Sem teto e Com teto para comparar.",
            itens: ["Sem teto: A 2125 mm", "Com teto: A 3125 mm"],
          },
          {
            titulo: "Painel e fonte do lado de fora",
            texto: "Painel elétrico e fonte de solda ficam fora da cabine, com acesso fácil.",
            botoes: [
              { texto: "Solicitar orçamento", orcamento: "Célula 04 — MODWELDING 2P 1R6" },
              { texto: "Baixar catálogo", link: "assets/catalogo/catalogo-imaj-celulas-de-solda.pdf", download: true },
            ],
          },
        ],
      },
    },
  ],

  /* ---------- MANUTENÇÃO E TREINAMENTO (robô 3D) ----------
     Cada passo é uma "rolada": o robô faz uma animação diferente em cada um.
     A ordem das animações é fixa (montagem, diagnóstico, preventiva, corretiva,
     treinamento, marcas); aqui você troca só os textos.
     O modelo 3D fica em assets/3d/robo-crp.glb. */
  robotica: {
    etiqueta: "Manutenção e treinamento",
    passos: [
      { titulo: "Seu robô, sempre produzindo", texto: "Cuidamos de robôs industriais do primeiro ciclo ao último: manutenção preventiva e corretiva, diagnóstico de falhas e treinamento da sua equipe.", itens: [] },
      { titulo: "Diagnóstico completo", texto: "Antes de trocar qualquer peça, entendemos o robô por inteiro: histórico de alarmes, folgas, ruídos, consumo dos motores e estado dos cabos.", itens: ["Leitura de alarmes e histórico", "Análise de folgas e ruídos", "Backup completo do controlador"] },
      { titulo: "Manutenção preventiva", texto: "Um plano de manutenção por eixo, seguindo as horas de trabalho do robô, evita que a parada aconteça no meio da produção.", itens: ["Troca de graxa e óleo dos redutores", "Baterias do encoder e do controlador", "Inspeção de cabos e chicotes"] },
      { titulo: "Manutenção corretiva", texto: "Quando a falha aparece, nossa equipe localiza a causa e coloca o robô de volta em operação, com atendimento em campo ou remoto.", itens: ["Diagnóstico de motores e redutores", "Troca de componentes", "Recalibração e teste de ciclo"] },
      { titulo: "Treinamento em robótica", texto: "Turmas práticas no robô da sua fábrica: do primeiro jog ao programa de produção completo.", itens: ["Operação e segurança", "Programação básica e avançada", "Manutenção de primeiro nível"] },
      { titulo: "Marcas que atendemos", texto: "Experiência nos principais fabricantes de robôs industriais do mercado.", itens: [], marcas: true },
    ],
  },

  /* ---------- SERVIÇOS (logo depois do robô 3D) ----------
     Cada aba tem "grupos" (ícone, título e lista de itens) ou, no treinamento, "tipos" e "topicos".
     Ícones disponíveis: veja js/icons.js. */
  servicos: {
    etiqueta: "Serviços",
    titulo: "Manutenção e treinamento de robôs industriais",
    texto: "Tudo o que fazemos para manter seus robôs produzindo, do plano preventivo ao reparo e à capacitação da sua equipe.",
    abas: [
      {
        id: "preventiva",
        nome: "Manutenção preventiva", curto: "Preventiva",
        resumo: "Inspeções e trocas planejadas para o robô não parar no meio da produção.",
        grupos: [
          { icone: "chave", titulo: "Inspeções mecânicas", itens: [
            "Verificação de folgas nos eixos e juntas",
            "Conferência de parafusos, fixações e bases (aperto e torque com torquímetro)",
            "Inspeção de cabos e chicotes quanto a desgaste, dobras ou cortes",
            "Checagem de mangueiras pneumáticas e hidráulicas (quando aplicável)",
            "Avaliação de contrapesos, cilindros de contrabalanço, travas e batentes mecânicos" ] },
          { icone: "gota", titulo: "Lubrificação e troca de óleos ou graxas", itens: [
            "Lubrificação de redutores conforme horas de trabalho (óleo ou graxa indicada pelo fabricante)",
            "Substituição de filtros e respiros de redutor",
            "Reaperto das tampas de graxa e óleo" ] },
          { icone: "raio", titulo: "Sistema elétrico e eletrônico", itens: [
            "Inspeção de cabos de potência e sinal (limpeza das conexões, sem danos, bem fixados)",
            "Testes de bateria de memória e encoders (substituição se necessária)",
            "Teste da bateria da CPU (substituição se necessária)",
            "Limpeza de ventiladores (troca quando necessária), filtros e dissipadores no controlador",
            "Medição da tensão de alimentação e aterramento" ] },
          { icone: "monitor", titulo: "Sistema de controle", itens: [
            "Backup dos programas, sistema e parâmetros do robô",
            "Verificação de alarmes registrados no histórico" ] },
          { icone: "alvo", titulo: "Precisão e segurança", itens: [
            "Testes de repetibilidade e trajetória",
            "Verificação dos sensores de segurança (limitadores de curso, cortinas de luz, E-Stop)",
            "Conferência dos encoders e resolvers" ] },
          { icone: "vassoura", titulo: "Limpeza geral", itens: [
            "Limpeza externa do robô e do controlador",
            "Limpeza interna do controlador",
            "Remoção de poeira, óleo ou resíduos acumulados" ] },
        ],
      },
      {
        id: "corretiva",
        nome: "Manutenção corretiva", curto: "Corretiva",
        resumo: "Quando a falha aparece: encontramos a causa, reparamos e validamos o robô.",
        grupos: [
          { icone: "lupa", titulo: "Diagnóstico da falha", itens: [
            "Leitura de alarmes no controlador do robô",
            "Testes elétricos, eletrônicos e mecânicos",
            "Análise de histórico de falhas e condições de operação" ] },
          { icone: "engrenagem", titulo: "Reparo e substituição de componentes", itens: [
            "Troca de motores (servomotores, encoders, resolvers) defeituosos",
            "Substituição de cabos danificados (potência e sinal)",
            "Troca de placas eletrônicas do controlador ou drive de eixo",
            "Substituição de redutores, engrenagens ou rolamentos com desgaste",
            "Reparo em sistemas pneumáticos e hidráulicos, quando aplicável" ] },
          { icone: "ajustes", titulo: "Ajustes e calibrações", itens: [
            "Recalibração de eixos e zero mecânico após troca de peças",
            "Ajuste de backlash e folgas em juntas",
            "Configuração de parâmetros de servo e controle" ] },
          { icone: "dados", titulo: "Recuperação de software e dados", itens: [
            "Restauração de backup de programas e parâmetros",
            "Reconfiguração de rede e integração com CLPs ou sistemas supervisórios" ] },
          { icone: "escudo", titulo: "Testes e validação", itens: [
            "Movimentação manual e automática para validar o reparo",
            "Teste de precisão e repetibilidade",
            "Ensaios de segurança (E-Stop, limitadores de curso, barreiras ópticas)" ] },
        ],
      },
      {
        id: "treinamento",
        nome: "Treinamento",
        resumo: "Turmas práticas de operação e programação: do primeiro contato com o robô à execução e ao backup de programas.",
        titulo: "Treinamentos robóticos operacionais focados",
        tipos: ["Robôs 6 eixos", "Robôs 4 eixos", "Cartesiano", "SCARA"],
        topicos: [
          "Introdução à robótica",
          "Tipos de robôs industriais (6 eixos, 4 eixos, cartesiano, SCARA, delta etc.)",
          "Aplicações típicas (solda, pintura, paletização, montagem, manipulação etc.)",
          "Partes principais de um robô",
          "Riscos em células robóticas",
          "Dispositivos de segurança",
          "Funções e entendimento das telas do pendant",
          "Sistemas de coordenadas (cartesiano, eixo a eixo, tool, base, usuário)",
          "Exercícios práticos de movimentação",
          "Tipos de programação (ensino manual, programação textual, offline)",
          "Conceitos de ponto, trajetória e movimento",
          "Tipos de movimento (linear, livre, curvo e circular)",
          "Estrutura básica de um programa robótico",
          "Lógica de controle: if, loop, wait, timer, IN, OUT",
          "Modos de operação seguros (manual, automático, setup)",
          "Execução de programas",
          "Criação e edição de pontos",
          "Exercícios práticos de programação básica",
          "Cuidados com preventivas dos robôs",
          "Backup e restauração de programas",
        ],
      },
    ],
  },

  /* ---------- SOBRE ---------- */
  sobre: {
    etiqueta: "Sobre a IMAJ",
    titulo: "Engenharia que coloca a indústria em movimento",
    paragrafos: [
      "A IMAJ Automação e Robótica desenvolve soluções completas para aumentar a produtividade, a qualidade e a segurança das linhas de produção. Atuamos do estudo de viabilidade à partida da máquina, com equipe própria de engenharia mecânica, elétrica e de software.",
      "Não ficamos presos a um único processo: integramos robôs, visão, CLPs, acionamentos e sistemas de dados em soluções sob medida para cada cliente e cada segmento.",
    ],
    imagem: "https://images.unsplash.com/photo-1716194583732-0b9874234218?auto=format&fit=crop&w=1200&q=70", // FOTO PROVISÓRIA
  },

  /* ---------- NÚMEROS (aparecem junto do "Sobre") ---------- */
  // Cada item mostra um número (valor, prefixo, sufixo) OU um título curto (titulo). Use só o que for verdade.
  numeros: [
    { valor: 15, prefixo: "+", sufixo: "", texto: "anos de experiência" },
    { titulo: "Engenharia própria", texto: "mecânica, elétrica e de software" },
    { titulo: "Multimarcas",        texto: "Yaskawa, KUKA, ABB, FANUC e outras" },
    { titulo: "Suporte técnico",    texto: "na partida e depois dela" },
  ],

  /* ---------- FAIXA DE DESTAQUE (foto larga com botão) ---------- */
  destaque: {
    etiqueta: "Em soluções de automação e robótica",
    titulo: "Do projeto à partida, com engenharia própria",
    imagem: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1920&q=70", // FOTO PROVISÓRIA
    video: "",   // opcional: link do YouTube. Se preencher, aparece o botão de play.
    botao: { texto: "Conheça a IMAJ", link: "#sobre" },
  },

  /* ---------- SEGMENTOS ATENDIDOS ---------- */
  segmentos: [
    "Automotivo", "Metalmecânico", "Alimentos e Bebidas", "Agroindústria",
    "Embalagens", "Plásticos", "Moveleiro", "Logística", "Química", "Farmacêutico",
  ],

  /* ---------- PROJETOS / CASES ----------
     "categoria" vira um botão de filtro automaticamente.
     Seção escondida por enquanto: troque para  mostrarProjetos: true  para ela (e o item "Projetos" do menu) voltar. */
  mostrarProjetos: false,
  projetos: [
    { titulo: "Célula de solda MIG com posicionador", categoria: "Soldagem",    texto: "Exemplo de projeto — descreva o desafio e o resultado.", imagem: "https://images.unsplash.com/photo-1735494033576-9c882e80504c?auto=format&fit=crop&w=900&q=70" }, // TROCAR
    { titulo: "Paletizador robotizado de sacaria",     categoria: "Paletização", texto: "Exemplo de projeto — descreva o desafio e o resultado.", imagem: "https://images.unsplash.com/photo-1701328778019-e95dedbf5346?auto=format&fit=crop&w=900&q=70" }, // TROCAR
    { titulo: "Pick & place guiado por visão",         categoria: "Visão",       texto: "Exemplo de projeto — descreva o desafio e o resultado.", imagem: "https://images.unsplash.com/photo-1761195696590-3490ea770aa1?auto=format&fit=crop&w=900&q=70" }, // TROCAR
    { titulo: "Retrofit de prensa hidráulica",         categoria: "Retrofit",    texto: "Exemplo de projeto — descreva o desafio e o resultado.", imagem: "https://images.unsplash.com/photo-1735494033514-47034e100d87?auto=format&fit=crop&w=900&q=70" }, // TROCAR
    { titulo: "Carga e descarga de torno CNC",         categoria: "Robótica",    texto: "Exemplo de projeto — descreva o desafio e o resultado.", imagem: "https://images.unsplash.com/photo-1647427060118-4911c9821b82?auto=format&fit=crop&w=900&q=70" }, // TROCAR
    { titulo: "Adequação NR-12 de linha de corte",     categoria: "Segurança",   texto: "Exemplo de projeto — descreva o desafio e o resultado.", imagem: "https://images.unsplash.com/photo-1735494033834-d303e729aa09?auto=format&fit=crop&w=900&q=70" }, // TROCAR
  ],

  /* ---------- COMO TRABALHAMOS ---------- */
  processo: [
    { titulo: "Diagnóstico",   texto: "Visitamos a planta, entendemos o processo e definimos metas de produção e retorno." },
    { titulo: "Projeto",       texto: "Engenharia mecânica, elétrica e de software, com simulação e aprovação do cliente." },
    { titulo: "Implementação", texto: "Fabricação, montagem, testes em nossa sede e instalação na sua fábrica." },
    { titulo: "Suporte",       texto: "Partida assistida, treinamento da equipe e acompanhamento contínuo." },
  ],

  /* ---------- CLIENTES E PARCEIROS ----------
     Logos em assets/img/clientes/. Lista vazia = a seção não aparece. */
  clientes: [
    // { nome: "Cliente X", logo: "assets/img/clientes/cliente-x.png" },
  ],

  /* ---------- CAIXA DE ORÇAMENTO ----------
     Abre em todos os botões "Solicitar orçamento" e também aparece na seção de contato.
     envio: endereço que recebe o formulário (veja COMO-EDITAR.md).
            Vazio = abre o programa de e-mail da pessoa com a solicitação pronta. */
  orcamento: {
    titulo: "Solicite um orçamento",
    texto: "Conte o seu processo. Nossa engenharia analisa a melhor solução e entra em contato para agendar a conversa.",
    passos: [
      "Você conta a peça e o processo",
      "Nossa engenharia avalia a melhor solução",
      "Agendamos a conversa e enviamos a proposta",
    ],
    botao: "Solicitar orçamento",
    envio: "https://formsubmit.co/ajax/atendimento@imajautomacao.com.br",
    sucesso: "Recebemos seus dados. Nossa equipe entrará em contato em breve para agendar a conversa.",
    consentimento: "Eu concordo em receber comunicações da IMAJ.",
    privacidade: "A IMAJ está comprometida a proteger e respeitar sua privacidade. Usaremos seus dados para responder a esta solicitação e, se você autorizar, para enviar comunicações. Você pode alterar suas preferências a qualquer momento.",
  },

  /* ---------- CONTATO ---------- */
  contato: {
    titulo: "Tem um processo que pode ser automatizado?",
    texto: "Conte o seu desafio. Nossa engenharia analisa e entra em contato para agendar a conversa.",
  },
};
