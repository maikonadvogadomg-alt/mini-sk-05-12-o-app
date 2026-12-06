/* =========================================================================
   Mini SK — 00c-ferr-dentro.js · 🧰 FERRAMENTAS QUE ABREM EM QUALQUER LUGAR (05/12)
   Quando o Mini SK abre FORA de um site (direto do arquivo, ou dentro desses
   programas que "viram app"), o Android/Chrome proíbe uma página HTML de falar
   com outra — as ferramentas (🗄 Banco, 🎯 Tocar e mudar, 🧰…) ficavam brancas
   ou sem enxergar o projeto. Aí usamos as ferramentas EMBUTIDAS (js/lib/ferr-embutidas.js),
   igual às "montadas em JS" do Caça-Bug. Num site (https) nada muda.
   ========================================================================= */
(function () {
  'use strict';
  var FORA = !/^https?:$/.test(location.protocol);
  window.SK_FORA_DO_SITE = FORA;
  if (!FORA) return;
  document.write('<script src="js/lib/ferr-embutidas.js"><\/script>');
  function trocar(fr) {
    var src = fr.getAttribute('src') || '';
    var cam = src.replace(/^\.\//, '').split(/[?#]/)[0];
    if (!/^ferramentas\//.test(cam) || !window.SK_FERR || window.SK_FERR[cam] == null || fr.dataset.dentro) return;
    fr.dataset.dentro = '1';
    var pasta = cam.split('/').slice(0, -1).join('/') + '/';
    var t = window.SK_FERR[cam];
    var base = '<base href="' + pasta + '">';
    t = /<head[^>]*>/i.test(t) ? t.replace(/<head[^>]*>/i, function (h) { return h + base; }) : base + t;
    fr.removeAttribute('src');
    fr.srcdoc = t;
  }
  function olhar(no) {
    if (!no || no.nodeType !== 1) return;
    if (no.tagName === 'IFRAME') trocar(no);
    if (no.querySelectorAll) no.querySelectorAll('iframe[src]').forEach(trocar);
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(olhar); if (m.type === 'attributes' && m.target.tagName === 'IFRAME') { m.target.dataset.dentro = ''; trocar(m.target); } }); })
    .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
})();
