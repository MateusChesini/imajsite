/* Monta o site a partir de window.SITE (js/content.js).
   Normalmente não é preciso editar este arquivo. */
(function () {
  var S = window.SITE, I = window.icone, E = S.empresa;
  // seções escondidas somem também do menu
  if (S.mostrarProjetos === false) S.menu = S.menu.filter(function (m) { return m.link !== '#projetos'; });
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var vazio = function (l) { return !l || !l.length; };
  var whatsLink = function (msg) { return 'https://wa.me/' + E.whatsapp + (msg ? '?text=' + encodeURIComponent(msg) : ''); };
  var fundo = function (src) { return src ? ' style="background-image:url(\'' + esc(src) + '\')"' : ''; };
  var setas = '<div class="setas"><button class="seta-btn ant" aria-label="Anterior">' + I('seta', 'vira') + '</button><button class="seta-btn prox" aria-label="Próximo">' + I('seta') + '</button></div>';
  function cab(etiqueta, titulo, texto, extra) {
    return '<div class="cab">' + '<div><span class="etiqueta">' + esc(etiqueta) + '</span>' + (titulo ? '<h2>' + titulo + '</h2>' : '') +
      (texto ? '<p>' + esc(texto) + '</p>' : '') + '</div>' + (extra || '') + '</div>';
  }

  /* ---------- ORÇAMENTO (formulário e caixa) ---------- */
  var O = S.orcamento || {};
  // países do campo Celular: [sigla (bandeira), nome, código]. O primeiro é o padrão.
  var PAISES = [['br','Brasil','+55'],['de','Alemanha','+49'],['ao','Angola','+244'],['ar','Argentina','+54'],['bo','Bolívia','+591'],
    ['ca','Canadá','+1'],['cl','Chile','+56'],['cn','China','+86'],['co','Colômbia','+57'],['ec','Equador','+593'],['es','Espanha','+34'],
    ['us','Estados Unidos','+1'],['fr','França','+33'],['in','Índia','+91'],['it','Itália','+39'],['jp','Japão','+81'],['mx','México','+52'],
    ['mz','Moçambique','+258'],['py','Paraguai','+595'],['pe','Peru','+51'],['pt','Portugal','+351'],['gb','Reino Unido','+44'],
    ['za','África do Sul','+27'],['uy','Uruguai','+598'],['ve','Venezuela','+58'],['', 'Outro país', '']];
  var bandeira = function (sigla) {
    return sigla ? '<img class="bandeira" src="https://flagcdn.com/' + sigla + '.svg" alt="" width="22" height="16">'
                 : '<svg class="bandeira" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2.5 12h19M12 2.5c3 3.2 3 15.8 0 19M12 2.5c-3 3.2-3 15.8 0 19" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  };
  var UFS = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'];
  var nForm = 0;
  function formOrcamento(assunto) {
    var id = 'orc' + (++nForm), a = 2 + Math.floor(Math.random() * 7), b = 1 + Math.floor(Math.random() * 8);
    var campo = function (nome, rotulo, attrs, classe) {
      return '<label class="campo ' + (classe || '') + '"><span>' + rotulo + '</span><input name="' + nome + '" ' + attrs + '></label>';
    };
    return '<form class="form-orc" novalidate data-soma="' + (a + b) + '">' +
      '<div class="campos">' +
        campo('nome', 'Nome*', 'required autocomplete="name"') +
        campo('email', 'E-mail*', 'type="email" required autocomplete="email"') +
        campo('empresa', 'Empresa*', 'required autocomplete="organization"') +
        campo('cargo', 'Cargo*', 'required autocomplete="organization-title"') +
        campo('pais', 'País*', 'required value="Brasil" autocomplete="country-name"') +
        '<label class="campo campo-uf"><span>Estado</span><select name="estado"><option value="">Selecione o estado</option>' +
          UFS.map(function (u) { return '<option>' + u + '</option>'; }).join('') + '</select></label>' +
        campo('cidade', 'Cidade*', 'required autocomplete="address-level2"') +
        '<div class="campo"><label for="' + id + 'tel">Celular*</label><div class="tel">' +
          '<span class="ddi"><span class="ddi-ver">' + bandeira('br') + '<b>+55</b></span>' + I('seta', 'ddi-seta') +
            '<select name="ddi" aria-label="País do celular">' + PAISES.map(function (p, i) {
              return '<option value="' + i + '"' + (i ? '' : ' selected') + '>' + p[1] + (p[2] ? ' (' + p[2] + ')' : '') + '</option>' + (i ? '' : '<option disabled>──────────</option>'); }).join('') + '</select></span>' +
          '<input id="' + id + 'tel" name="celular" type="tel" required inputmode="tel" autocomplete="tel-national" placeholder="(00) 00000-0000"></div></div>' +
        campo('assunto', 'Assunto ou processo de interesse*', 'required value="' + esc(assunto) + '"', 'inteiro') +
        '<label class="campo inteiro"><span>Conte mais sobre a peça ou o processo <em>(opcional)</em></span><textarea name="mensagem" rows="3"></textarea></label>' +
        campo('verificacao', a + ' + ' + b + ' = ?*', 'required inputmode="numeric" autocomplete="off"', 'curto') +
        '<input class="pote" name="_site" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '</div>' +
      '<label class="aceite"><input type="checkbox" name="comunicacoes" value="sim"><span>' + esc(O.consentimento || 'Eu concordo em receber comunicações.') + '</span></label>' +
      '<p class="privacidade">' + esc(O.privacidade || '') + '</p>' +
      '<p class="form-erro" role="alert"></p>' +
      '<button class="btn btn-vermelho btn-enviar" type="submit">' + esc(O.botao || 'Solicitar orçamento') + I('seta') + '</button>' +
    '</form>';
  }
  function ligarFormularios(raiz) {
    raiz.querySelectorAll('.form-orc').forEach(function (f) {
      var tel = f.querySelector('[name=celular]'), pais = f.querySelector('[name=pais]'), ddi = f.querySelector('[name=ddi]');
      var ehBrasil = function () { return /^bra[sz]il$/i.test(pais.value.trim()); };
      var simples = function (s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase(); };
      // troca a bandeira e o código mostrados; no Brasil o número ganha a máscara (00) 00000-0000
      var mostraDdi = function () {
        var p = PAISES[+ddi.value];
        f.querySelector('.ddi-ver').innerHTML = bandeira(p[0]) + '<b>' + (p[2] || '+') + '</b>';
        tel.placeholder = p[2] === '+55' ? '(00) 00000-0000' : (p[2] ? 'Número com código de área' : '+ código do país e número');
        if (p[2] !== '+55') tel.value = tel.value.replace(/[()]/g, '').replace(/\s+/g, ' ').trim();
      };
      ddi.addEventListener('change', mostraDdi);
      // escrever o país no campo "País" já escolhe o código do celular
      pais.addEventListener('input', function () {
        var nome = simples(pais.value), i = PAISES.findIndex(function (p) { return p[2] && simples(p[1]) === nome; });
        if (i < 0 && /^(eua|usa|united states)$/.test(nome)) i = 11;
        if (i >= 0 && +ddi.value !== i) { ddi.value = i; mostraDdi(); }
      });
      tel.addEventListener('input', function () {
        if (PAISES[+ddi.value][2] !== '+55') return;
        var d = tel.value.replace(/\D/g, '').slice(0, 11), r = d;
        if (d.length > 2) r = '(' + d.slice(0, 2) + ') ' + d.slice(2);
        if (d.length > 7) r = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4);
        tel.value = r;
      });
      pais.addEventListener('input', function () { f.classList.toggle('exterior', !ehBrasil()); });
      f.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var erro = f.querySelector('.form-erro'); erro.textContent = '';
        f.classList.add('tentou');
        var verif = f.querySelector('[name=verificacao]');
        verif.setCustomValidity(verif.value.trim() && +verif.value !== +f.dataset.soma ? 'Conta incorreta' : '');
        if (!f.checkValidity()) {
          erro.textContent = verif.validationMessage === 'Conta incorreta' ? 'A conta de verificação está incorreta.' : 'Preencha os campos obrigatórios destacados.';
          var inv = f.querySelector(':invalid'); if (inv) inv.focus();
          return;
        }
        var dados = new FormData(f);
        if (dados.get('_site')) { sucesso(f); return; }   // robô de spam
        var pd = PAISES[+dados.get('ddi')] || PAISES[0];
        dados.set('celular', (pd[2] ? pd[2] + ' ' : '') + dados.get('celular'));   // e-mail recebe o número com o código do país
        dados.delete('ddi'); dados.delete('_site'); dados.delete('verificacao');
        dados.append('_subject', 'Solicitação de orçamento — ' + dados.get('assunto'));
        if (O.envio) {
          var btn = f.querySelector('.btn-enviar'), rotBtn = btn.innerHTML;
          btn.disabled = true; btn.classList.add('enviando'); btn.innerHTML = '<i class="giro"></i>Enviando…';
          // e-mail com rótulos legíveis; "Responder" vai direto para o cliente
          var rotulos = { nome: 'Nome', email: 'E-mail', empresa: 'Empresa', cargo: 'Cargo', pais: 'País', estado: 'Estado', cidade: 'Cidade', celular: 'Celular', assunto: 'Assunto', mensagem: 'Detalhes', comunicacoes: 'Aceita receber comunicações' };
          var envio = new FormData();
          dados.forEach(function (v, k) { envio.append(rotulos[k] || k, k === 'comunicacoes' ? 'Sim' : v); });
          if (!dados.get('comunicacoes')) envio.append(rotulos.comunicacoes, 'Não');
          envio.append('_replyto', dados.get('email'));
          envio.append('_template', 'table');   // FormSubmit: e-mail em formato de tabela
          fetch(O.envio, { method: 'POST', body: envio, headers: { Accept: 'application/json' } })
            .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw j; return j; }); })
            .then(function (j) { if (j && String(j.success) === 'false') throw j; sucesso(f); })
            .catch(function (j) {
              if (window.console) console.warn('Envio do orçamento falhou:', j);
              erro.textContent = /activat/i.test((j && j.message) || '')
                ? 'O formulário ainda está aguardando ativação. Fale com a gente: ' + E.telefone + ' · ' + E.email
                : 'Não foi possível enviar agora. Tente de novo ou fale com a gente: ' + E.telefone + ' · ' + E.email;
              btn.disabled = false; btn.classList.remove('enviando'); btn.innerHTML = rotBtn;
            });
        } else {
          var rot = { nome: 'Nome', email: 'E-mail', empresa: 'Empresa', cargo: 'Cargo', pais: 'País', estado: 'Estado', cidade: 'Cidade', celular: 'Celular', assunto: 'Assunto', mensagem: 'Detalhes', comunicacoes: 'Aceita comunicações' };
          var corpo = Object.keys(rot).map(function (k) { return rot[k] + ': ' + (dados.get(k) || '-'); }).join('\n');
          location.href = 'mailto:' + E.email + '?subject=' + encodeURIComponent(dados.get('_subject')) + '&body=' + encodeURIComponent(corpo);
          sucesso(f, 'Abrimos o seu programa de e-mail com a solicitação pronta. É só enviar.');
        }
      });
    });
  }
  function sucesso(f, txt) {
    var corpo = f.closest('.orc-corpo'); if (corpo) corpo.classList.add('enviado');
    var nome = ((f.querySelector('[name=nome]') || {}).value || '').trim().split(/\s+/)[0];
    f.innerHTML = '<div class="orc-ok" role="status">' +
      '<svg class="ok-anim" viewBox="0 0 100 100" aria-hidden="true">' +
        '<circle class="ok-onda" cx="50" cy="50" r="38"/><circle class="ok-fundo" cx="50" cy="50" r="38"/>' +
        '<circle class="ok-aro" cx="50" cy="50" r="38"/><path class="ok-check" d="M31 51 l13 13 l26 -28"/></svg>' +
      '<h3>' + (nome ? 'Obrigado, ' + esc(nome) + '!' : 'Solicitação enviada!') + '</h3>' +
      '<p>' + esc(txt || O.sucesso || 'Recebemos seus dados. Nossa equipe entrará em contato em breve.') + '</p>' +
      (f.closest('.orc-modal') ? '<button type="button" class="btn btn-contorno ok-voltar" data-fechar>Voltar ao site</button>' : '') +
    '</div>';
  }
  /* ---------- FOTO EM TELA CHEIA (galeria das células) ---------- */
  var tc = document.createElement('div');
  tc.className = 'tela-cheia'; tc.hidden = true; tc.setAttribute('role', 'dialog'); tc.setAttribute('aria-modal', 'true'); tc.setAttribute('aria-label', 'Foto em tela cheia');
  tc.innerHTML = '<div class="tc-topo"><span class="tc-titulo"></span><span class="tc-num"></span>' +
      '<button class="tc-fechar" aria-label="Fechar">' + I('fechar') + '</button></div>' +
    '<div class="tc-palco"><img alt=""></div>' +
    '<button class="tc-seta tc-ant" aria-label="Foto anterior">' + I('seta', 'vira') + '</button>' +
    '<button class="tc-seta tc-prox" aria-label="Próxima foto">' + I('seta') + '</button>' +
    '<p class="tc-leg"></p>';
  document.body.appendChild(tc);
  var tcFotos = [], tcI = 0, tcVolta = null;
  function tcMostra(n) {
    tcI = (n + tcFotos.length) % tcFotos.length;
    var img = tc.querySelector('.tc-palco img');
    img.classList.remove('entra'); void img.offsetWidth;
    img.src = tcFotos[tcI].src; img.alt = tcFotos[tcI].leg || ''; img.classList.add('entra');
    tc.querySelector('.tc-leg').textContent = tcFotos[tcI].leg || '';
    tc.querySelector('.tc-num').textContent = tcFotos.length > 1 ? (tcI + 1) + ' / ' + tcFotos.length : '';
  }
  function telaCheia(fotos, inicio, titulo) {
    tcFotos = fotos; tcVolta = document.activeElement;
    tc.classList.toggle('uma', fotos.length < 2);
    tc.querySelector('.tc-titulo').textContent = titulo || '';
    tcMostra(inicio || 0);
    tc.hidden = false; document.body.classList.add('travado');
    requestAnimationFrame(function () { tc.classList.add('aberta'); });
    tc.querySelector('.tc-fechar').focus({ preventScroll: true });
  }
  function fecharTelaCheia() {
    if (tc.hidden) return;
    tc.classList.remove('aberta'); document.body.classList.remove('travado');
    setTimeout(function () { tc.hidden = true; }, 250);
    if (tcVolta && tcVolta.focus) tcVolta.focus({ preventScroll: true });
  }
  tc.addEventListener('click', function (e) {
    if (e.target.closest('.tc-ant')) tcMostra(tcI - 1);
    else if (e.target.closest('.tc-prox')) tcMostra(tcI + 1);
    else if (e.target.closest('.tc-fechar') || !e.target.closest('img')) fecharTelaCheia();
  });
  document.addEventListener('keydown', function (e) {
    if (tc.hidden) return;
    if (e.key === 'Escape') { e.stopImmediatePropagation(); fecharTelaCheia(); }
    else if (e.key === 'ArrowLeft') tcMostra(tcI - 1);
    else if (e.key === 'ArrowRight') tcMostra(tcI + 1);
  }, true);
  // arrastar o dedo para os lados troca a foto (celular)
  var tcX = null;
  tc.addEventListener('touchstart', function (e) { tcX = e.touches[0].clientX; }, { passive: true });
  tc.addEventListener('touchend', function (e) {
    if (tcX === null) return; var dx = e.changedTouches[0].clientX - tcX; tcX = null;
    if (Math.abs(dx) > 50 && tcFotos.length > 1) tcMostra(tcI + (dx < 0 ? 1 : -1));
  });

  var caixaOrc = document.createElement('div');
  caixaOrc.className = 'orc-modal'; caixaOrc.hidden = true; caixaOrc.setAttribute('role', 'dialog'); caixaOrc.setAttribute('aria-modal', 'true');
  document.body.appendChild(caixaOrc);
  function abrirOrcamento(assunto) {
    caixaOrc.innerHTML = '<div class="orc-caixa">' +
      '<aside class="orc-lado"><div class="orc-lado-int">' +
        '<img class="orc-logo" src="' + esc(E.logoEscuro) + '" alt="' + esc(E.nome) + '">' +
        '<span class="etiqueta clara">Orçamento</span><h2>' + esc(O.titulo || 'Solicite um orçamento') + '</h2><p>' + esc(O.texto || '') + '</p>' +
        (vazio(O.passos) ? '' : '<ol class="orc-passos">' + O.passos.map(function (p, i) { return '<li><b>0' + (i + 1) + '</b>' + esc(p) + '</li>'; }).join('') + '</ol>') +
        '<div class="orc-contato"><span>' + I('telefone') + esc(E.telefone) + '</span><span>' + I('email') + esc(E.email) + '</span></div>' +
      '</div></aside>' +
      '<div class="orc-corpo"><button class="fechar-modal" aria-label="Fechar">' + I('fechar') + '</button>' +
        '<h3>Preencha seus dados</h3><p class="orc-sub">Entraremos em contato para agendar a conversa.</p>' + formOrcamento(assunto) + '</div>' +
    '</div>';
    ligarFormularios(caixaOrc);
    caixaOrc.hidden = false; document.body.classList.add('travado');
    setTimeout(function () { var p = caixaOrc.querySelector('[name=nome]'); if (p) p.focus({ preventScroll: true }); }, 350);
  }
  function fecharOrcamento() { if (caixaOrc.hidden) return; caixaOrc.hidden = true; document.body.classList.remove('travado'); }
  caixaOrc.addEventListener('mousedown', function (e) { if (e.target === caixaOrc) fecharOrcamento(); });
  caixaOrc.addEventListener('click', function (e) { if (e.target.closest('.fechar-modal, [data-fechar]')) fecharOrcamento(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-orcamento]');
    if (!b) return;
    e.preventDefault();
    var assunto = b.getAttribute('data-orcamento');
    setTimeout(function () { abrirOrcamento(assunto); }, document.body.classList.contains('menu-aberto') ? 400 : 0);
  });

  /* ---------- TOPO + MENU EM TELA CHEIA ---------- */
  $('topo').innerHTML =
    '<a href="#inicio" class="marca"><img src="' + esc(E.logoEscuro) + '" alt="' + esc(E.nome) + '"></a>' +
    '<div class="topo-dir">' +
      '<button class="btn btn-vermelho so-desk" data-orcamento>Solicitar orçamento</button>' +
      '<button class="btn-menu" id="btnMenu" aria-label="Abrir menu"><span class="bolinha">' + I('menu') + '</span><small>Menu</small></button>' +
    '</div>';
  var MD = S.menuDestaque || {};
  $('menuTela').innerHTML =
    '<div class="menu-topo">' +
      '<a href="#inicio" class="marca"><img src="' + esc(E.logoEscuro) + '" alt="' + esc(E.nome) + '"></a>' +
      '<button class="btn-menu" id="btnFechar" aria-label="Fechar menu"><span class="bolinha">' + I('fechar') + '</span><small>Fechar</small></button>' +
    '</div>' +
    '<div class="menu-int">' +
      '<nav class="menu-links">' + S.menu.map(function (m, i) {
        return '<a href="' + esc(m.link) + '" style="--i:' + i + '"><span class="n">0' + (i + 1) + '</span><span class="t">' + esc(m.texto) + '</span>' + I('seta', 'seta-menu') + '</a>';
      }).join('') + '</nav>' +
      '<div class="menu-sol" style="--i:3"><h4>Soluções</h4><div class="menu-sol-lista">' + S.solucoes.map(function (s, i) {
        return '<button data-sol="' + i + '">' + I(s.icone) + '<span>' + esc(s.titulo) + '</span></button>';
      }).join('') + '</div></div>' +
      (MD.imagem ? '<a class="menu-card" href="' + esc(MD.link) + '" style="--i:5"><div class="menu-card-foto"' + fundo(MD.imagem) + '></div>' +
        '<div class="menu-card-txt"><span class="etiqueta clara">' + esc(MD.etiqueta) + '</span><h3>' + esc(MD.titulo) + '</h3><span class="link-seta">' + esc(MD.botao) + I('seta') + '</span></div></a>' : '') +
    '</div>' +
    '<div class="menu-rodape">' +
      '<span>' + I('telefone') + esc(E.telefone) + '</span><span>' + I('email') + esc(E.email) + '</span><span>' + I('local') + esc(E.endereco) + '</span>' +
      '<button class="btn btn-vermelho" data-orcamento>Solicitar orçamento' + I('seta') + '</button>' +
    '</div>';
  var abrirMenu = function (abre) { document.body.classList.toggle('menu-aberto', abre); };
  $('btnMenu').onclick = function () { abrirMenu(true); };
  $('btnFechar').onclick = function () { abrirMenu(false); };
  $('menuTela').addEventListener('click', function (e) {
    var b = e.target.closest('[data-sol]');
    if (b) { abrirMenu(false); setTimeout(function () { abrirSolucao(S.solucoes[+b.dataset.sol]); }, 350); return; }
    if (e.target.closest('a, [data-orcamento]')) abrirMenu(false);
  });

  /* ---------- HERO (slides) ---------- */
  var SL = S.slides, BD = S.bannerDestaque;
  // destaque "Projetos especiais": vai no alto do texto de cada slide, sempre logo acima da etiqueta
  var destaque = BD ? '<button class="hero-especial" data-orcamento="' + esc(BD.orcamento || BD.titulo) + '">' +
    '<i class="pulso"></i><strong>' + esc(BD.titulo) + '</strong><span>' + esc(BD.texto) + '</span>' + I('seta') + '</button>' : '';
  $('inicio').innerHTML =
    SL.map(function (s, i) {
      return '<div class="slide' + (i ? '' : ' ativo') + '">' +
        '<div class="slide-foto"' + fundo(s.imagem) + '></div>' +
        '<div class="slide-txt">' + destaque + '<span class="etiqueta clara">' + esc(s.etiqueta) + '</span>' +
          '<h1>' + esc(s.titulo) + '</h1><p>' + esc(s.texto) + '</p>' +
          (s.botao ? '<a class="link-seta" href="' + esc(s.botao.link) + '">' + esc(s.botao.texto) + I('seta') + '</a>' : '') +
        '</div></div>';
    }).join('') +
    '<div class="hero-ctrl">' +
      '<div class="setas"><button class="seta-btn" id="hAnt" aria-label="Anterior">' + I('seta', 'vira') + '</button><button class="seta-btn" id="hProx" aria-label="Próximo">' + I('seta') + '</button></div>' +
      '<div class="hero-prog">' + SL.map(function (_, i) { return '<button aria-label="Slide ' + (i + 1) + '"><i></i></button>'; }).join('') + '</div>' +
      '<span class="hero-num" id="hNum">01 / ' + String(SL.length).padStart(2, '0') + '</span>' +
    '</div>';
  (function () {
    var slides = document.querySelectorAll('.slide'), barras = document.querySelectorAll('.hero-prog button'), atual = 0, timer;
    function ir(n) {
      atual = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('ativo', i === atual); });
      barras.forEach(function (b, i) { b.classList.toggle('feito', i < atual); b.classList.remove('ativo'); void b.offsetWidth; b.classList.toggle('ativo', i === atual); });
      $('hNum').textContent = String(atual + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
      clearTimeout(timer); timer = setTimeout(function () { ir(atual + 1); }, 6500);
    }
    $('hAnt').onclick = function () { ir(atual - 1); };
    $('hProx').onclick = function () { ir(atual + 1); };
    barras.forEach(function (b, i) { b.onclick = function () { ir(i); }; });
    ir(0);
  })();

  /* ---------- FAIXA COM SLOGAN ---------- */
  var frase = '<span>' + esc(E.slogan) + '</span>';
  $('slogan').innerHTML = '<div class="slogan-int">' + frase + frase + frase + frase + '</div>';

  /* ---------- CARROSSEL GENÉRICO ---------- */
  function carrossel(raiz) {
    var trilho = raiz.querySelector('.trilho'), barra = raiz.querySelector('.prog i');
    var passo = function () { var c = trilho.children[0]; return c ? c.getBoundingClientRect().width + 24 : 300; };
    raiz.querySelector('.ant').onclick = function () { trilho.scrollBy({ left: -passo(), behavior: 'smooth' }); };
    raiz.querySelector('.prox').onclick = function () { trilho.scrollBy({ left: passo(), behavior: 'smooth' }); };
    function atualiza() {
      var max = trilho.scrollWidth - trilho.clientWidth;
      var vis = trilho.clientWidth / trilho.scrollWidth;
      barra.style.width = (vis * 100) + '%';
      barra.style.left = (max > 0 ? (trilho.scrollLeft / max) * (100 - vis * 100) : 0) + '%';
    }
    trilho.addEventListener('scroll', atualiza, { passive: true });
    window.addEventListener('resize', atualiza);
    // arrastar com o mouse
    var arrastando = false, x0, s0, moveu;
    trilho.addEventListener('mousedown', function (e) { arrastando = true; moveu = false; x0 = e.pageX; s0 = trilho.scrollLeft; trilho.classList.add('arrastando'); });
    window.addEventListener('mousemove', function (e) { if (!arrastando) return; if (Math.abs(e.pageX - x0) > 5) moveu = true; trilho.scrollLeft = s0 - (e.pageX - x0); });
    window.addEventListener('mouseup', function () { arrastando = false; trilho.classList.remove('arrastando'); });
    trilho.addEventListener('click', function (e) { if (moveu) { e.preventDefault(); e.stopPropagation(); moveu = false; } }, true);
    setTimeout(atualiza, 50);
    return atualiza;
  }

  /* ---------- SOLUÇÕES ---------- */
  /* Marcas de robôs: logos soltos, sem caixa. */
  function itensMarcas(oculto) {
    return S.marcas.map(function (m, i) {
      if (typeof m === 'string') m = { nome: m };
      return '<li class="logo-marca" style="--i:' + i + '">' + (m.logo
        ? '<img src="' + esc(m.logo) + '" alt="' + (oculto ? '' : esc(m.nome)) + '" title="' + esc(m.nome) + '" decoding="async">'
        : '<span class="marca-nome">' + esc(m.nome) + '</span>') + '</li>';
    }).join('');
  }
  function logosMarcas() { return '<ul class="marcas">' + itensMarcas() + '</ul>'; }
  // faixa que corre sozinha: 4 cópias da lista (metade da trilha = 2 cópias, para emendar sem pulo)
  function trilhaMarcas(oculta) {
    var ul = function (h) { return '<ul class="marcas"' + (h ? ' aria-hidden="true"' : '') + '>' + itensMarcas(h) + '</ul>'; };
    return '<div class="marcas-trilha"' + (oculta ? ' aria-hidden="true"' : '') + '>' + ul(oculta) + ul(true) + ul(true) + ul(true) + '</div>';
  }
  function faixaMarcas() {
    return '<div class="marcas-faixa">' +
      '<p class="marcas-tit"><span>' + esc(S.marcasTitulo || 'Marcas que atendemos') + '</span></p>' +
      '<div class="marcas-rolo">' + trilhaMarcas(false) + '<div class="marcas-luz" aria-hidden="true">' + trilhaMarcas(true) + '</div></div>' +
    '</div>';
  }
  // equilibra o tamanho visual: logos compridos ficam mais baixos, logos "quadrados" mais altos
  function ajustarLogos(raiz) {
    (raiz || document).querySelectorAll('.logo-marca img').forEach(function (img) {
      var f = function () {
        if (!img.naturalWidth) return;
        var k = Math.sqrt(5 * img.naturalHeight / img.naturalWidth);
        img.style.setProperty('--k', Math.min(1.5, Math.max(0.72, k)).toFixed(3));
      };
      if (img.complete) f(); else img.addEventListener('load', f, { once: true });
    });
  }
  $('solucoes').innerHTML =
    '<div class="container">' + cab('Nossas soluções', 'Do projeto da célula à manutenção do robô', 'Integramos células robotizadas, automatizamos máquinas e cuidamos dos seus robôs com manutenção e treinamento: uma única parceira do projeto à operação.', setas) + '</div>' +
    '<div class="trilho cards-sol">' + S.solucoes.map(function (s, i) {
      return '<article class="card-sol">' +
        '<div class="card-foto"' + fundo(s.imagem) + '>' + (s.imagem ? '' : I(s.icone, 'ico-grande')) + '</div>' +
        '<div class="card-txt"><span class="card-ico">' + I(s.icone) + '</span><h3>' + esc(s.titulo) + '</h3><p>' + esc(s.texto) + '</p></div>' +
        '<button class="mais" data-sol="' + i + '" aria-label="Detalhes de ' + esc(s.titulo) + '">' + I('mais') + '</button>' +
      '</article>';
    }).join('') + '</div>' +
    '<div class="container"><div class="prog"><i></i></div>' +
    (vazio(S.marcas) ? '' : faixaMarcas()) +
    '</div>';
  carrossel($('solucoes'));

  /* Modal de detalhes */
  var modal = $('modal');
  function abrirModal(s) {
    modal.innerHTML = '<div class="modal-caixa">' +
      '<div class="modal-foto"' + fundo(s.imagem) + '></div>' +
      '<div class="modal-txt"><span class="card-ico">' + I(s.icone) + '</span><h3>' + esc(s.titulo) + '</h3><p>' + esc(s.texto) + '</p>' +
      (vazio(s.itens) ? '' : '<ul>' + s.itens.map(function (t) { return '<li>' + I('check') + esc(t) + '</li>'; }).join('') + '</ul>') +
      (s.marcas && !vazio(S.marcas) ? '<div class="modal-marcas"><h4>Marcas atendidas</h4>' + logosMarcas() + '</div>' : '') +
      '<button class="btn btn-vermelho" data-orcamento="' + esc(s.titulo) + '">Quero um orçamento' + I('seta') + '</button></div>' +
      '<button class="fechar-modal" aria-label="Fechar">' + I('fechar') + '</button></div>';
    ajustarLogos(modal);
    modal.hidden = false; document.body.classList.add('travado');
  }
  function fecharModal() { modal.hidden = true; document.body.classList.remove('travado'); }
  modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('.fechar-modal') || e.target.closest('a, [data-orcamento]')) fecharModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { fecharModal(); abrirMenu(false); fecharOrcamento(); } });
  function abrirSolucao(s) {
    var m = s.link && /^#celulas\/(.+)$/.exec(s.link);
    if (m && irCategoria(m[1])) return;
    var ms = s.link && /^#servicos\/(.+)$/.exec(s.link);
    if (ms && irServico(ms[1])) return;
    var alvo = s.link && document.querySelector(s.link);
    if (alvo) alvo.scrollIntoView({ behavior: 'smooth' }); else abrirModal(s);
  }
  document.querySelectorAll('.card-sol').forEach(function (c, i) {
    c.addEventListener('click', function () { abrirSolucao(S.solucoes[i]); });
  });

  /* ---------- CÉLULAS ROBOTIZADAS (por categoria) ---------- */
  var CI = S.celulasIntro || {}, CELS = S.celulas || [];
  // categorias com  oculta: true  não aparecem no site (nem as células delas)
  var CATS = (S.categoriasCelulas || []).filter(function (k) { return !k.oculta; });
  if ((S.categoriasCelulas || []).length) CELS = CELS.filter(function (c) { return !c.categoria || CATS.some(function (k) { return k.id === c.categoria; }); });
  var irCategoria = function () {};
  if (vazio(CELS) && vazio(CATS)) $('celulas').remove();
  else {
    if (vazio(CATS)) CATS = [{ id: '', nome: 'Células', icone: 'robo' }];
    var celsDe = function (k) {
      return CELS.filter(function (c) { return !k.id || c.categoria === k.id || (!c.categoria && k === CATS[0]); });
    };
    var baixar = function (cat, classe, texto) {
      return '<a class="btn ' + classe + '" href="' + esc(cat.arquivo) + '" download="' + esc(cat.nomeArquivo || '') + '">' + I('baixar') + esc(texto) + '</a>';
    };
    $('celulas').innerHTML = '<div class="container">' + cab(CI.etiqueta, esc(CI.titulo), CI.texto) +
      (CATS.length > 1 ? '<div class="cat-cel" role="tablist">' + CATS.map(function (k, i) {
        var n = celsDe(k).length;
        return '<button role="tab" data-cat="' + i + '">' + I(k.icone || 'robo') +
          '<span><strong>' + esc(k.nome) + '</strong><small>' + (n ? n + (n > 1 ? ' modelos' : ' modelo') : 'Sob medida') + '</small></span></button>';
      }).join('') + '</div>' : '') +
      '<div id="painelCat"></div></div>';

    var mostrarCelula = function (lista, i) {
      var c = lista[i];
      var fotos = [{ imagem: c.imagem, legenda: 'Vista geral' }].concat(c.vistas || []);
      $('painelCel').innerHTML =
        '<div class="cel-grade">' +
          '<div class="cel-galeria">' +
            '<div class="cel-foto"><img id="celFoto" src="' + esc(c.imagem) + '" alt="' + esc(c.nome) + '"><span id="celLegenda">Vista geral</span></div>' +
            '<div class="cel-minis">' + fotos.map(function (f, k) {
              return '<button class="' + (k ? '' : 'ativo') + '" data-src="' + esc(f.imagem) + '" data-leg="' + esc(f.legenda) + '"><img src="' + esc(f.imagem) + '" alt="' + esc(f.legenda) + '" loading="lazy"></button>';
            }).join('') + '</div>' +
          '</div>' +
          '<div class="cel-info">' +
            '<span class="etiqueta">' + esc(c.codigo) + '</span><h3>' + esc(c.nome) + '</h3><p class="cel-sub">' + esc(c.subtitulo) + '</p>' +
            '<div class="cel-como"><h4>Como funciona</h4><p>' + esc(c.comoFunciona) + '</p></div>' +
            '<h4 class="cel-tit">Especificações técnicas</h4>' +
            '<dl class="specs">' + (c.especificacoes || []).map(function (e) { return '<div><dt>' + esc(e[0]) + '</dt><dd>' + esc(e[1]) + '</dd></div>'; }).join('') + '</dl>' +
            '<button class="btn btn-vermelho" data-orcamento="' + esc(c.codigo + ' — ' + c.nome) + '">Solicitar orçamento desta célula' + I('seta') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="cel-destaques">' + (c.destaques || []).map(function (d) {
          return '<div class="cel-dest">' + I(d.icone) + '<div><h4>' + esc(d.titulo) + '</h4><p>' + esc(d.texto) + '</p></div></div>';
        }).join('') + '</div>';
      // célula em 3D (js/celula3d.js): palco que rola com a página, logo abaixo dos destaques
      var M = c.modelo3d;
      if (M && !vazio(M.passos)) {
        var sec = document.createElement('section');
        sec.className = 'robotica celula3d palco-celula';
        sec.id = 'cel3d';
        sec.dataset.modelo = M.arquivo; sec.dataset.perfil = M.perfil;
        sec.style.setProperty('--rb-n', M.passos.length);
        var D3 = { etiqueta: M.etiqueta || (c.codigo + ' em 3D'), passos: M.passos };
        sec.innerHTML = htmlPalco(D3, 'c3', 'Carregando a célula em 3D', 'Role para ver a célula em ação',
          M.teto ? '<div class="c3-teto" role="group" aria-label="Teto da célula">' +
            '<button data-teto="0" class="ativo" aria-pressed="true">Sem teto</button><button data-teto="1" aria-pressed="false">Com teto</button></div>' : '');
        $('painelCel').appendChild(sec);
        document.dispatchEvent(new CustomEvent('celula3d:montar', { detail: sec }));
      } else document.dispatchEvent(new CustomEvent('celula3d:montar', { detail: null }));
      $('painelCat').querySelectorAll('.abas button').forEach(function (b) { var at = +b.dataset.cel === i; b.classList.toggle('ativo', at); b.setAttribute('aria-selected', at); });
      var minis = $('painelCel').querySelectorAll('.cel-minis button'), fotoAtual = 0;
      minis.forEach(function (b, k) {
        b.onclick = function () {
          $('celFoto').src = b.dataset.src; $('celLegenda').textContent = b.dataset.leg; fotoAtual = k;
          minis.forEach(function (x) { x.classList.toggle('ativo', x === b); });
        };
      });
      // clicar na foto grande abre em tela cheia
      var cf = $('celFoto').parentNode;
      cf.insertAdjacentHTML('beforeend', '<span class="cel-ampliar" aria-hidden="true">' + I('ampliar') + '</span>');
      cf.setAttribute('role', 'button'); cf.tabIndex = 0; cf.setAttribute('aria-label', 'Ver foto em tela cheia');
      var abre = function () {
        telaCheia([].map.call(minis.length ? minis : [{ dataset: { src: $('celFoto').src, leg: 'Vista geral' } }], function (b) { return { src: b.dataset.src, leg: b.dataset.leg }; }), fotoAtual, c.codigo + ' — ' + c.nome);
      };
      cf.onclick = abre;
      cf.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abre(); } };
    };

    var mostrarCategoria = function (i) {
      var k = CATS[i], lista = celsDe(k), cat = k.catalogo, P = $('painelCat');
      document.querySelectorAll('.cat-cel button').forEach(function (b) { var at = +b.dataset.cat === i; b.classList.toggle('ativo', at); b.setAttribute('aria-selected', at); });
      if (lista.length) {
        P.innerHTML =
          (lista.length > 1 ? '<div class="abas" role="tablist">' + lista.map(function (c, j) {
            return '<button role="tab" data-cel="' + j + '"><span>' + esc(c.codigo) + '</span><strong>' + esc(c.nome) + '</strong></button>';
          }).join('') + '</div>' : '') +
          '<div class="painel-cel" id="painelCel"></div>' +
          (cat ? '<div class="catalogo-faixa">' +
            '<div class="catalogo-capa"' + fundo(cat.capa) + '><span>' + I('baixar') + '</span></div>' +
            '<div class="catalogo-txt"><span class="etiqueta clara">Download</span><h3>' + esc(cat.titulo) + '</h3><p>' + esc(cat.texto) + '</p></div>' +
            '<div class="catalogo-acoes">' + baixar(cat, 'btn-vermelho', 'Baixar catálogo completo') + '<small>' + esc(cat.tamanho || '') + '</small></div>' +
          '</div>' : '');
        P.querySelectorAll('.abas button').forEach(function (b) { b.onclick = function () { mostrarCelula(lista, +b.dataset.cel); }; });
        mostrarCelula(lista, 0);
      } else {
        document.dispatchEvent(new CustomEvent('celula3d:montar', { detail: null }));
        var B2 = k.emBreve || {};
        P.innerHTML = '<div class="cat-vazia">' +
          '<div class="cat-vazia-foto"' + fundo(B2.imagem) + '>' + I(k.icone || 'robo') + '</div>' +
          '<div class="cat-vazia-txt"><span class="etiqueta">Projeto sob medida</span>' +
            '<h3>' + esc(B2.titulo || 'Células de ' + k.nome.toLowerCase()) + '</h3><p>' + esc(B2.texto || '') + '</p>' +
            (vazio(B2.itens) ? '' : '<ul>' + B2.itens.map(function (t) { return '<li>' + I('check') + esc(t) + '</li>'; }).join('') + '</ul>') +
            '<p class="cat-nota">Os modelos padronizados desta linha entram em breve no catálogo. Enquanto isso, a engenharia da IMAJ projeta a célula para o seu processo.</p>' +
            '<button class="btn btn-vermelho" data-orcamento="' + esc(B2.titulo || k.nome) + '">Solicitar projeto' + I('seta') + '</button>' +
          '</div></div>';
      }
      P.classList.remove('troca'); void P.offsetWidth; P.classList.add('troca');
    };
    document.querySelectorAll('.cat-cel button').forEach(function (b) { b.onclick = function () { mostrarCategoria(+b.dataset.cat); }; });
    mostrarCategoria(0);

    // links "#celulas/paletizacao" (no menu, nos cards ou na URL) abrem a categoria certa
    irCategoria = function (id) {
      var i = CATS.map(function (k) { return k.id; }).indexOf(id);
      if (i < 0) return false;
      mostrarCategoria(i);
      $('celulas').scrollIntoView({ behavior: 'smooth' });
      return true;
    };
    var deHash = function () { var m = /^#celulas\/(.+)$/.exec(location.hash); if (m) irCategoria(decodeURIComponent(m[1])); };
    window.addEventListener('hashchange', deHash); deHash();
  }

  /* ---------- PALCO 3D: robô de manutenção (js/robo3d.js) e células de solda do catálogo (js/celula3d.js) ----------
     Mesmo palco para os dois: cena 3D fixa na tela e um texto por passo. */
  function htmlPalco(D, pre, carregando, dica, extra) {
    var n = D.passos.length;
    return '<div class="rb-palco">' +
      '<div class="rb-cena" id="' + pre + 'Cena"><div class="rb-rotulos" id="' + pre + 'Rotulos"></div>' +
        '<div class="rb-carregando"><i></i><span>' + carregando + '</span></div></div>' +
      (extra || '') +
      '<div class="container rb-txt">' +
        '<span class="etiqueta clara">' + esc(D.etiqueta) + '</span>' +
        '<div class="rb-passos">' + D.passos.map(function (p, i) {
          return '<article class="rb-passo' + (i ? '' : ' ativo') + '" data-i="' + i + '">' +
            '<span class="rb-num">' + (i < 9 ? '0' : '') + (i + 1) + '<small> / ' + (n < 10 ? '0' : '') + n + '</small></span>' +
            '<h2>' + esc(p.titulo) + '</h2><p>' + esc(p.texto) + '</p>' +
            (vazio(p.itens) ? '' : '<ul>' + p.itens.map(function (t) { return '<li>' + I('check') + esc(t) + '</li>'; }).join('') + '</ul>') +
            (p.marcas && !vazio(S.marcas) ? logosMarcas() : '') +
            (vazio(p.botoes) ? '' : '<div class="rb-botoes">' + p.botoes.map(function (b, k) {
              var cls = 'btn ' + (k ? 'btn-linha-clara' : 'btn-vermelho');
              return b.orcamento ? '<button class="' + cls + '" data-orcamento="' + esc(b.orcamento) + '">' + esc(b.texto) + I('seta') + '</button>'
                : '<a class="' + cls + '" href="' + esc(b.link || '#') + '"' + (b.download ? ' download' : '') + '>' + esc(b.texto) + I(b.download ? 'baixar' : 'seta') + '</a>';
            }).join('') + '</div>') +
          '</article>';
        }).join('') + '</div>' +
        '<div class="rb-prog">' + D.passos.map(function (p, i) { return '<button data-i="' + i + '" aria-label="' + esc(p.titulo) + '"' + (i ? '' : ' class="ativo"') + '></button>'; }).join('') + '</div>' +
        '<div class="rb-dica"><span></span>' + dica + '</div>' +
      '</div>' +
    '</div>';
  }
  (function () {
    var sec = $('robotica'), D = S.robotica;
    if (!sec) return;
    if (!D || vazio(D.passos)) { sec.remove(); return; }
    sec.style.setProperty('--rb-n', D.passos.length);
    sec.innerHTML = htmlPalco(D, 'rb', 'Carregando o robô 3D', 'Role para ver o robô em ação');
  })();

  /* ---------- SERVIÇOS (abas: preventiva, corretiva, treinamento) ---------- */
  var SV = S.servicos, irServico = function () { return false; };
  if (!SV || vazio(SV.abas)) $('servicos').remove();
  else {
    var painelSv = function (a) {
      var cta = '<button class="btn btn-vermelho" data-orcamento="' + esc(a.nome) + '">Solicitar orçamento' + I('seta') + '</button>';
      if (!vazio(a.topicos)) {
        return '<div class="sv-trein">' +
          '<div class="sv-trein-lado">' +
            '<h3>' + esc(a.titulo || a.nome) + '</h3><p>' + esc(a.resumo) + '</p>' +
            (vazio(a.tipos) ? '' : '<h4>Tipos de robô</h4><div class="pilulas">' + a.tipos.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>') +
            (vazio(S.marcas) ? '' : '<h4>Marcas</h4>' + logosMarcas()) +
            cta +
          '</div>' +
          '<ol class="sv-topicos">' + a.topicos.map(function (t, i) {
            return '<li><span>' + String(i + 1).padStart(2, '0') + '</span>' + esc(t) + '</li>';
          }).join('') + '</ol>' +
        '</div>';
      }
      return '<div class="sv-topo"><p>' + esc(a.resumo) + '</p>' + cta + '</div>' +
        '<div class="sv-grupos">' + (a.grupos || []).map(function (g) {
          return '<div class="sv-grupo"><span class="sv-ico">' + I(g.icone || 'check') + '</span><h3>' + esc(g.titulo) + '</h3>' +
            '<ul>' + g.itens.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
        }).join('') + '</div>';
    };
    $('servicos').innerHTML = '<div class="container">' + cab(SV.etiqueta, esc(SV.titulo), SV.texto) +
      '<div class="sv-abas" role="tablist">' + SV.abas.map(function (a, i) {
        return '<button role="tab" data-i="' + i + '"' + (i ? '' : ' class="ativa"') + '><small>' + String(i + 1).padStart(2, '0') + '</small>' + '<span class="sv-longo">' + esc(a.nome) + '</span><span class="sv-curto">' + esc(a.curto || a.nome) + '</span></button>';
      }).join('') + '</div>' +
      SV.abas.map(function (a, i) { return '<div class="sv-painel' + (i ? '' : ' ativo') + '" role="tabpanel" data-i="' + i + '"' + (i ? ' hidden' : '') + '>' + painelSv(a) + '</div>'; }).join('') +
    '</div>';
    var abaSv = function (i) {
      $('servicos').querySelectorAll('.sv-abas button').forEach(function (b) { b.classList.toggle('ativa', +b.dataset.i === i); });
      $('servicos').querySelectorAll('.sv-painel').forEach(function (p) { var on = +p.dataset.i === i; p.hidden = !on; p.classList.toggle('ativo', on); });
    };
    $('servicos').querySelectorAll('.sv-abas button').forEach(function (b) { b.onclick = function () { abaSv(+b.dataset.i); }; });
    irServico = function (id) {
      var i = SV.abas.map(function (a) { return a.id; }).indexOf(id);
      if (i < 0) return false;
      abaSv(i); $('servicos').scrollIntoView({ behavior: 'smooth' });
      return true;
    };
    var deHashSv = function () { var m = /^#servicos\/(.+)$/.exec(location.hash); if (m) irServico(decodeURIComponent(m[1])); };
    window.addEventListener('hashchange', deHashSv); deHashSv();
  }
  ajustarLogos();

  /* ---------- SOBRE + NÚMEROS + SEGMENTOS ---------- */
  var B = S.sobre;
  $('sobre').innerHTML = '<div class="container sobre-grade">' +
    '<div class="sobre-foto"' + fundo(B.imagem) + '></div>' +
    '<div class="sobre-txt"><span class="etiqueta">' + esc(B.etiqueta) + '</span><h2>' + esc(B.titulo) + '</h2>' +
      B.paragrafos.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
      (vazio(S.numeros) ? '' : '<div class="numeros">' + S.numeros.map(function (n) {
        if (n.valor == null) return '<div class="num num-txt"><strong>' + esc(n.titulo) + '</strong><span>' + esc(n.texto) + '</span></div>';
        return '<div class="num"><strong data-alvo="' + n.valor + '" data-pre="' + esc(n.prefixo || '') + '" data-suf="' + esc(n.sufixo || '') + '">' +
          esc(n.prefixo || '') + '0' + esc(n.sufixo || '') + '</strong><span>' + esc(n.texto) + '</span></div>';
      }).join('') + '</div>') +
    '</div></div>' +
    (vazio(S.segmentos) ? '' : '<div class="container segmentos"><h4>Segmentos atendidos</h4><div class="pilulas">' +
      S.segmentos.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div></div>');

  /* ---------- DESTAQUE ---------- */
  var D = S.destaque;
  if (!D) $('destaque').remove();
  else $('destaque').innerHTML = '<div class="destaque-foto"' + fundo(D.imagem) + '></div><div class="destaque-txt">' +
    (D.video ? '<a class="play" href="' + esc(D.video) + '" target="_blank" rel="noopener" aria-label="Assistir vídeo">' + I('play') + '</a>' : '') +
    '<span class="etiqueta clara">' + esc(D.etiqueta) + '</span><h2>' + esc(D.titulo) + '</h2>' +
    '<a class="link-seta" href="' + esc(D.botao.link) + '">' + esc(D.botao.texto) + I('seta') + '</a></div>';

  /* ---------- PROJETOS ---------- */
  if (S.mostrarProjetos === false || vazio(S.projetos)) $('projetos').remove();
  else {
    var cats = [];
    S.projetos.forEach(function (p) { if (p.categoria && cats.indexOf(p.categoria) < 0) cats.push(p.categoria); });
    $('projetos').innerHTML = '<div class="container">' + cab('Projetos', 'Soluções que já estão produzindo', 'Alguns dos projetos que entregamos.', setas) +
      '<div class="filtros">' + ['Todos'].concat(cats).map(function (c, i) {
        return '<button class="' + (i ? '' : 'ativo') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
      }).join('') + '</div></div>' +
      '<div class="trilho cards-proj">' + S.projetos.map(function (p) {
        return '<article class="proj" data-cat="' + esc(p.categoria) + '">' +
          '<div class="proj-foto"' + fundo(p.imagem) + '>' + (p.imagem ? '' : I('robo', 'ico-grande')) + '</div>' +
          '<span class="pilula">' + esc(p.categoria) + '</span><h3>' + esc(p.titulo) + '</h3><p>' + esc(p.texto) + '</p>' +
        '</article>';
      }).join('') + '</div>' +
    '<div class="container"><div class="prog"><i></i></div></div>';
    var atualizaProj = carrossel($('projetos'));
    document.querySelectorAll('.filtros button').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('.filtros button').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        var c = b.dataset.cat;
        document.querySelectorAll('.proj').forEach(function (p) { p.hidden = !(c === 'Todos' || p.dataset.cat === c); });
        document.querySelector('.cards-proj').scrollLeft = 0; atualizaProj();
      });
    });
  }

  /* ---------- PROCESSO ---------- */
  $('processo').innerHTML = '<div class="container">' + cab('Como trabalhamos', 'Do diagnóstico à partida da máquina') +
    '<ol class="etapas">' + S.processo.map(function (e, i) {
      return '<li style="--i:' + i + '"><span class="n">' + String(i + 1).padStart(2, '0') + '</span><h3>' + esc(e.titulo) + '</h3><p>' + esc(e.texto) + '</p></li>';
    }).join('') + '</ol></div>';
  // linha do tempo: acende etapa por etapa quando a seção aparece na tela
  var etapas = document.querySelector('.etapas');
  if (etapas) new IntersectionObserver(function (es, o) {
    if (es[0].isIntersecting) { etapas.classList.add('ligada'); o.disconnect(); }
  }, { threshold: 0.35 }).observe(etapas);

  /* ---------- CLIENTES ---------- */
  if (vazio(S.clientes)) $('clientes').remove();
  else $('clientes').innerHTML = '<div class="container">' + cab('Clientes e parceiros', 'Quem confia na IMAJ') +
    '<div class="grade-clientes">' + S.clientes.map(function (c) {
      return '<div class="cliente"><img src="' + esc(c.logo) + '" alt="' + esc(c.nome) + '" loading="lazy"></div>';
    }).join('') + '</div></div>';

  /* ---------- CONTATO ---------- */
  var redes = Object.keys(E.redes).filter(function (k) { return E.redes[k]; });
  var redesHtml = redes.length ? '<div class="redes">' + redes.map(function (k) {
    return '<a href="' + esc(E.redes[k]) + '" target="_blank" rel="noopener" aria-label="' + k + '">' + I(k) + '</a>';
  }).join('') + '</div>' : '';
  var cartaoCt = function (ico, rot, txt, href, fora) {
    var tag = href ? 'a href="' + esc(href) + '"' + (fora ? ' target="_blank" rel="noopener"' : '') : 'div';
    return '<' + tag + ' class="ct-cartao">' + I(ico) + '<span><small>' + rot + '</small><strong>' + esc(txt).replace('@', '@<wbr>') + '</strong></span></' + tag.split(' ')[0] + '>';
  };
  $('contato').innerHTML = '<div class="container"><div class="contato-caixa">' +
    '<div class="contato-txt"><span class="etiqueta clara">Fale com a IMAJ</span><h2>' + esc(S.contato.titulo) + '</h2><p>' + esc(S.contato.texto) + '</p>' + redesHtml + '</div>' +
    '<div class="contato-cartoes">' +
      cartaoCt('telefone', 'Telefone', E.telefone, 'tel:+' + E.whatsapp) +
      cartaoCt('whatsapp', 'WhatsApp', 'Chamar agora', whatsLink(), true) +
      cartaoCt('email', 'E-mail', E.email, 'mailto:' + E.email) +
      cartaoCt('local', 'Endereço', E.endereco, 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(E.endereco.replace('—', ',')), true) +
    '</div>' +
    '</div></div>' +
    (E.mapa ? '<div class="container mapa"><iframe src="' + esc(E.mapa) + '" loading="lazy" title="Mapa"></iframe></div>' : '');

  /* ---------- RODAPÉ ---------- */
  $('rodape').innerHTML = '<div class="container">' +
    '<div class="rodape-topo"><img class="logo-rodape" src="' + esc(E.logoEscuro) + '" alt="' + esc(E.nome) + '">' +
      '<nav>' + S.menu.map(function (m) { return '<a href="' + esc(m.link) + '">' + esc(m.texto) + '</a>'; }).join('') + '</nav></div>' +
    '<div class="rodape-info"><p>' + esc(E.endereco) + '</p><p>' + esc(E.telefone) + ' · ' + esc(E.email) + '</p><p>' + esc(E.horario) + '</p>' + redesHtml + '</div>' +
    '<div class="copy">© ' + new Date().getFullYear() + ' ' + esc(E.nome) + '. Todos os direitos reservados.</div></div>';

  /* ---------- BARRA DE ATALHOS ---------- */
  var nAt = S.atalhos || 5;
  $('atalhos').innerHTML = S.solucoes.slice(0, nAt).map(function (s, i) {
    return '<button data-sol="' + i + '">' + I(s.icone) + '<span>' + esc(s.atalho || s.titulo) + '</span></button>';
  }).join('') + '<a href="#solucoes" class="todas">' + I('mais') + '<span>Todas as soluções</span></a>';
  $('atalhos').querySelectorAll('button').forEach(function (b) { b.onclick = function () { abrirSolucao(S.solucoes[+b.dataset.sol]); }; });

  $('whats').href = whatsLink('Olá, IMAJ! Vim pelo site.');
  // símbolo oficial do WhatsApp (preenchido), no lugar do ícone de traço
  $('whats').innerHTML = '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>';

  /* ---------- COMPORTAMENTOS ---------- */
  var topo = $('topo');
  var ultimoY = 0;
  var aoRolar = function () {
    var y = window.scrollY;
    topo.classList.toggle('rolado', y > 60);
    if (Math.abs(y - ultimoY) > 6) { topo.classList.toggle('escondido', y > ultimoY && y > 400); ultimoY = y; }
  };
  window.addEventListener('scroll', aoRolar, { passive: true }); aoRolar();

  // tela de abertura: some quando a página termina de carregar (no máximo 2,5 s)
  var liberar = function () { setTimeout(function () { document.body.classList.add('carregado'); }, 700); };
  if (document.readyState === 'complete') liberar(); else window.addEventListener('load', liberar);
  setTimeout(function () { document.body.classList.add('carregado'); }, 2500);

  var revelar = document.querySelectorAll('.cab, .sobre-grade > *, .num, .etapas li, .contato-caixa, .destaque-txt, .segmentos, .cliente');
  revelar.forEach(function (el) { el.classList.add('revela'); });
  var obs = new IntersectionObserver(function (ents) {
    ents.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('visivel');
      var n = en.target.querySelector('[data-alvo]');
      if (n) contar(n);
      obs.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  revelar.forEach(function (el) { obs.observe(el); });

  function contar(el) {
    var alvo = +el.dataset.alvo, t0 = null;
    function passo(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1400, 1), v = Math.round(alvo * (1 - Math.pow(1 - p, 3)));
      el.textContent = el.dataset.pre + v + el.dataset.suf;
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }
})();
