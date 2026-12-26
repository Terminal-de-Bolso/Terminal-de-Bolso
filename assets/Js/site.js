(function () {
  var btn = document.getElementById('tema');
  var root = document.documentElement;

  function temaAtual() {
    if (root.dataset.theme === 'dark' || root.dataset.theme === 'light') return root.dataset.theme;
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }

  function atualizarRotuloTema() {
    if (!btn) return;
    btn.textContent = temaAtual() === 'dark' ? '☀ Claro' : '☾ Escuro';
  }

  atualizarRotuloTema();

  if (btn) {
    btn.addEventListener('click', function () {
      var proximo = temaAtual() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = proximo;
      try { localStorage.setItem('tema', proximo); } catch (e) {}
      atualizarRotuloTema();

      var frame = document.querySelector('iframe.giscus-frame');
      if (frame && frame.contentWindow) {
        frame.contentWindow.postMessage({ giscus: { setConfig: { theme: proximo } } }, 'https://giscus.app');
      }
    });
  }

  // Barra de progresso de leitura + botão voltar ao topo
  var topo = document.getElementById('voltar-topo');
  var prog = document.getElementById('progresso-leitura');

  function atualizarScroll() {
    if (topo) topo.classList.toggle('visivel', window.scrollY > 360);
    if (prog && document.body.dataset.post === '1') {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.display = 'block';
      prog.style.width = (h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0).toFixed(1) + '%';
    }
  }

  atualizarScroll();
  window.addEventListener('scroll', atualizarScroll, { passive: true });
  window.addEventListener('resize', atualizarScroll, { passive: true });

  if (topo) {
    topo.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Helper seguro para copiar texto
  async function copiarTexto(texto) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto);
      return;
    }
    var area = document.createElement('textarea');
    area.value = texto;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    document.body.removeChild(area);
  }

  function ligarBotaoCopiar(botao, obterTexto) {
    botao.addEventListener('click', async function () {
      try {
        await copiarTexto(obterTexto());
        var original = botao.dataset.labelOriginal || botao.textContent;
        botao.dataset.labelOriginal = original;
        botao.textContent = 'Copiado!';
        botao.classList.add('copiado');
        setTimeout(function () {
          botao.textContent = original;
          botao.classList.remove('copiado');
        }, 1800);
      } catch (e) {}
    });
  }

  // Botões do "Cantinho do terminal" na home
  document.querySelectorAll('.cp').forEach(function (cpBtn) {
    var cmd = cpBtn.closest('.cmd');
    var code = cmd && cmd.querySelector('code');
    if (code) ligarBotaoCopiar(cpBtn, function () { return code.textContent.trim(); });
  });

  // Botão "Copiar" automático em todos os blocos <pre><code> dentro dos posts
  document.querySelectorAll('.post-content pre').forEach(function (pre) {
    if (pre.parentElement && pre.parentElement.classList.contains('codigo-wrap')) return;
    var code = pre.querySelector('code') || pre;
    var wrap = document.createElement('div');
    wrap.className = 'codigo-wrap';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    var cp = document.createElement('button');
    cp.type = 'button';
    cp.className = 'cp-bloco';
    cp.textContent = 'Copiar';
    cp.setAttribute('aria-label', 'Copiar código');
    wrap.appendChild(cp);

    ligarBotaoCopiar(cp, function () { return code.textContent.replace(/\n$/, ''); });
  });

  // Busca instantânea e filtro por categoria na página /arquivo/
  var inputBusca = document.getElementById('busca-arquivo');
  var botoesCat = document.querySelectorAll('.filtro-btn');
  var cards = document.querySelectorAll('#lista-arquivo .card-post');
  var vazio = document.getElementById('arquivo-vazio');
  var contagem = document.getElementById('contagem-posts');
  var btnLimpar = document.getElementById('limpar-filtro');

  if (inputBusca && cards.length > 0) {
    var catAtiva = 'todos';

    function normalizar(str) {
      return (str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
    }

    function aplicarFiltro() {
      var termo = normalizar(inputBusca.value.trim());
      var visiveis = 0;

      cards.forEach(function (card) {
        var cat = card.getAttribute('data-cat') || '';
        var texto = normalizar(card.getAttribute('data-busca') || '');
        var okCat = catAtiva === 'todos' || cat === catAtiva;
        var okBusca = !termo || texto.indexOf(termo) !== -1;
        var mostrar = okCat && okBusca;
        card.hidden = !mostrar;
        if (mostrar) visiveis++;
      });

      if (contagem) contagem.textContent = String(visiveis);
      if (vazio) vazio.hidden = visiveis > 0;
    }

    inputBusca.addEventListener('input', aplicarFiltro);

    botoesCat.forEach(function (b) {
      b.addEventListener('click', function () {
        catAtiva = b.getAttribute('data-cat') || 'todos';
        botoesCat.forEach(function (x) { x.classList.remove('ativo'); });
        b.classList.add('ativo');
        aplicarFiltro();
      });
    });

    if (btnLimpar) {
      btnLimpar.addEventListener('click', function () {
        inputBusca.value = '';
        catAtiva = 'todos';
        botoesCat.forEach(function (x) {
          x.classList.toggle('ativo', x.getAttribute('data-cat') === 'todos');
        });
        aplicarFiltro();
        inputBusca.focus();
      });
    }
  }
})();
