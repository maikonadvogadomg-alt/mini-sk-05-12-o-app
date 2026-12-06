/* =========================================================================
   Mini SK — 00-core.js
   Base de tudo: atalhos, eventos, avisos, janelas de confirmação e o
   banco de dados do navegador (IndexedDB), onde os projetos ficam salvos.
   ========================================================================= */
window.SK = window.SK || {};
(function (SK) {
  'use strict';

  SK.version = '2026.11.15-i';
  SK.versaoTexto = '05/12-O — 🎯 Tocar e mudar mais fácil no celular: não escurece (só contorno azul), a janelinha em ABAS (Texto · Cor · Tamanho · Lugar e jeito · Código · IA) e menor, ▾ encolhe, deitado fica lado a lado, 🌓 claro/escuro · 05/12-N — 📱 Simular como vai ficar: o app numa tela de celular (pequeno/grande/tablet) + 🔎 o que vai dar problema no 🌐 site/PWA, no 📦 APK e no 📲 programa que vira app (tela branca, chiclete, zoom, arquivo que falta, caminho com /, chave no código…) e 🔧 conserta o que dá — sem mandar para o GitHub nem baixar no celular · 05/12-M — 🧰 As ferramentas HTML (🗄 Banco, 🎯 Tocar e mudar, 🧰 todas) abrem em qualquer lugar: quando o Mini SK roda fora de um site (direto do arquivo ou dentro desses programas que viram app), elas vão EMBUTIDAS, igual às montadas do Caça-Bug — não ficam mais brancas · 05/12-L — 🐙 GitHub: projeto GRANDE agora vai (os textos vão em pacotes — 400 arquivos = 5 pedidos, em vez de 400); se o GitHub pedir para esperar, espera e tenta de novo sozinho; avisa ANTES se tiver chave/senha num arquivo (o GitHub bloqueia) e manda sem ele; o .env nunca vai; avisa arquivo acima de 100 MB · 05/12-K — ⚡ Node: 🚀 Rodar tudo (um toque: liga o lacre, recarrega e continua sozinho, instala e roda o comando certo) · botões dos comandos de sempre (instalar, rodar, construir, parar) · 🔎 Procurar biblioteca no npm → ➕ Instalar ou 📝 pôr no package.json · 05/12-J — 🎯 Tocar e mudar: 🔧 Mais ajustes (jeito: lado a lado/um embaixo do outro/grade · alinhar · posição: grudado no topo/fixo embaixo · largura/altura · espaço · borda e cor · sombra · transparência · letra) e 📋 o código do pedaço (ver, mudar, colar) · 05/12-I — 🎯 Tocar e mudar CONSERTADO no celular: o toque do dedo abre o painel (antes só o clique de mouse funcionava); arrastar o dedo rola e não escolhe · 05/12-H — 🎯 Tocar e mudar: ⬆ Subir / ⬇ Descer (mudar de lugar), as imagens do projeto aparecem e no ▶ Usar os links abrem as outras páginas · 05/12-G — 🎯 Tocar e mudar: abra o HTML do projeto, toque em cima de qualquer coisa e mude ali mesmo (texto, cor, tamanho, cantos, esconder, apagar), ou peça para a 🤖 IA mudar SÓ aquele pedaço · ⚙️ Tudo → 🧷 Tela firme · ↩ desfazer · 05/12-F — 🧷 APK sem chiclete: a janela do Android não estica mais (em todas as páginas e no navegador de dentro) e o hub do 🧩 Montar também não · 📤 Mandar a explicação do Montar pelo WhatsApp · 05/12-E — 🧩 Montar com um toque, SEM IA (no topo do 🧩 Modularizar): os HTML de fontes/ viram ferramentas + hub.html · 📋 Explicação para a IA (cola no AI Studio) · 05/12-D — ☁️ EAS: 🔢 Pegar o número do projeto sozinho (acha ou cria no Expo e preenche o dono) e, se o navegador bloquear, a receita do GitHub cria sozinha na hora de compilar · 05/12-C — 📸 checkpoints temporários: quando o projeto vai para o GitHub, as fotos dele são apagadas sozinhas e o espaço volta (e 🧹 Limpar agora) · 👤 Perfil do projeto (.sk/perfil.md): a IA lê e segue, junto com o diário · 05/12-B — 🔗 Ligar o projeto ao banco (🗄 Banco → 🔗): a 🤖 IA desenha as tabelas, cria no Neon (só acrescenta, nunca apaga) e põe no projeto o login com e-mail e senha — sem servidor · 📤📥 exportar/importar a ligação · 05/12-A — 💳 crédito que resta em cada resposta (botão 💳) · 🎙 conversar por voz (botão grandão; no PC o microfone grava e vira texto). Antes: 🆕 no 🧰 Ferramentas, faixa "Com o projeto aberto": 🗺 Mapeador (mapa do projeto, entende a Replit), 🔬 Dissecador (arquivo grande em blocos, 🤖 explica), ✂️ Dividir e Juntar sem Python, 🚀 Meu Projeto (setup que leva o projeto para o PC/Termux) · 🗄 Banco atualizado (a 🤖 IA recebe o esquema direto na caixa) · 🎨 mais 4 temas simples (Grafite, Verde escuro, Noturno de luz quente, Claro cinza) e Tamanho da tela (Normal, Grande, Maior) · (o resto igual ao 23/11-B)';
  SK.$ = (s, r) => (r || document).querySelector(s);
  SK.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  SK.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  SK.uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  SK.fmt = (n) => Number(n || 0).toLocaleString('pt-BR');
  SK.bytes = (n) => n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(1) + ' MB';
  SK.debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  // ── Eventos entre módulos (cada módulo conversa pelos eventos, não direto) ──
  const listeners = {};
  SK.on = (name, fn) => { (listeners[name] = listeners[name] || []).push(fn); return () => { listeners[name] = listeners[name].filter((f) => f !== fn); }; };
  SK.emit = (name, data) => { (listeners[name] || []).slice().forEach((fn) => { try { fn(data); } catch (e) { console.error('[evento ' + name + ']', e); } }); };

  // ── Aviso rápido na parte de baixo ──────────────────────────────────────────
  let toastTimer;
  SK.toast = (msg, kind) => {
    let el = SK.$('#toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg;
    el.className = 'toast show' + (kind ? ' ' + kind : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.className = 'toast'; }, kind === 'error' ? 6000 : 3200);
  };

  // ── Janela própria (confirm/prompt do navegador falham em alguns celulares) ──
  function modal({ title, message, input, value, okText, cancelText, danger, senha }) {
    return new Promise((resolve) => {
      const wrap = document.createElement('div');
      wrap.className = 'modal-wrap';
      wrap.innerHTML =
        '<div class="modal" role="dialog" aria-modal="true">' +
        (title ? '<h3>' + SK.esc(title) + '</h3>' : '') +
        (message ? '<p>' + SK.esc(message) + '</p>' : '') +
        (input ? '<input class="inp" type="' + (senha ? 'password' : 'text') + '" spellcheck="false" autocomplete="' + (senha ? 'new-password' : 'off') + '">' : '') +
        '<div class="row end"><button class="btn" data-x="no">' + SK.esc(cancelText || 'Cancelar') + '</button>' +
        '<button class="btn ' + (danger ? 'danger' : 'primary') + '" data-x="ok">' + SK.esc(okText || 'OK') + '</button></div></div>';
      document.body.appendChild(wrap);
      const inp = SK.$('input', wrap);
      if (inp) { inp.value = value || ''; setTimeout(() => { inp.focus(); const dot = inp.value.lastIndexOf('.'); inp.setSelectionRange(0, dot > 0 ? dot : inp.value.length); }, 30); }
      else setTimeout(() => SK.$('[data-x="ok"]', wrap).focus(), 30);
      const done = (ok) => { wrap.remove(); resolve(input ? (ok ? inp.value : null) : ok); };
      wrap.addEventListener('click', (e) => { const x = e.target.closest('[data-x]'); if (x) done(x.dataset.x === 'ok'); else if (e.target === wrap) done(false); });
      wrap.addEventListener('keydown', (e) => { if (e.key === 'Escape') done(false); if (e.key === 'Enter' && (input || e.target.tagName !== 'BUTTON')) { e.preventDefault(); done(true); } });
    });
  }
  SK.confirm = (message, opts) => modal(Object.assign({ message, okText: 'Confirmar' }, opts || {}));
  SK.prompt = (message, value, opts) => modal(Object.assign({ message, input: true, value }, opts || {}));

  // ── Baixar arquivo ──────────────────────────────────────────────────────────
  SK.download = (name, data, mime) => {
    const blob = data instanceof Blob ? data : new Blob([data], { type: mime || 'text/plain;charset=utf-8' });
    // Dentro do APK (WebView) o navegador não baixa sozinho: o app Android salva em Downloads.
    if (window.AndroidBridge && window.AndroidBridge.salvar) {
      const r = new FileReader();
      r.onload = () => { const res = window.AndroidBridge.salvar(name, String(r.result).split(',')[1] || '', blob.type || ''); if (res !== 'ok') SK.toast('Não consegui salvar: ' + res, 'error'); };
      r.readAsDataURL(blob);
      return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  };
  // ── Mandar para o Drive / WhatsApp / e-mail (o "Compartilhar" do celular) ──
  // Abre a lista do aparelho e você escolhe o Drive. Sem cadastro no Google.
  // Onde não existe (PC antigo, APK sem ponte): baixa o arquivo.
  SK.compartilhar = async (name, data, mime) => {
    const blob = data instanceof Blob ? data : new Blob([data], { type: mime || 'application/octet-stream' });
    try {
      const file = new File([blob], name, { type: blob.type || mime || 'application/octet-stream' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return 'compartilhado'; }
    } catch (e) { if (e && e.name === 'AbortError') return 'cancelado'; }
    SK.download(name, blob, mime);
    SK.toast('Este aparelho não abriu o "Compartilhar": o arquivo foi baixado. Mande para o Drive pelo app do Drive (＋ → Enviar).');
    return 'baixado';
  };
  SK.copy = async (text) => {
    try { await navigator.clipboard.writeText(text); SK.toast('Copiado'); }
    catch { const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); SK.toast('Copiado'); } catch { SK.toast('Não consegui copiar', 'error'); } ta.remove(); }
  };

  // ── Configurações pequenas (localStorage) ───────────────────────────────────
  SK.pref = {
    get(k, def) { try { const v = localStorage.getItem('minisk:' + k); return v == null ? def : JSON.parse(v); } catch { return def; } },
    set(k, v) { try { localStorage.setItem('minisk:' + k, JSON.stringify(v)); } catch {} },
  };

  // ── Banco do navegador (IndexedDB): aguenta projetos grandes ────────────────
  const DB_NAME = 'mini-sk', DB_VER = 1;
  let dbPromise = null;
  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('projects')) db.createObjectStore('projects', { keyPath: 'name' });
        if (!db.objectStoreNames.contains('checkpoints')) {
          const s = db.createObjectStore('checkpoints', { keyPath: 'id' });
          s.createIndex('project', 'project');
        }
        if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }
  function tx(store, mode, fn) {
    return openDB().then((db) => new Promise((resolve, reject) => {
      const t = db.transaction(store, mode);
      fn(t.objectStore(store));
      t.oncomplete = () => resolve(true);
      t.onerror = () => reject(t.error);
      t.onabort = () => reject(t.error || new Error('Não consegui salvar (o espaço do navegador pode estar cheio)'));
    }));
  }
  const reqP = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  SK.db = {
    get: (store, key) => openDB().then((db) => reqP(db.transaction(store).objectStore(store).get(key))),
    all: (store) => openDB().then((db) => reqP(db.transaction(store).objectStore(store).getAll())),
    allByIndex: (store, index, value) => openDB().then((db) => reqP(db.transaction(store).objectStore(store).index(index).getAll(value))),
    put: (store, value, key) => tx(store, 'readwrite', (s) => { key === undefined ? s.put(value) : s.put(value, key); }),
    del: (store, key) => tx(store, 'readwrite', (s) => { s.delete(key); }),
  };
  SK.storageInfo = async () => {
    try { const e = await navigator.storage.estimate(); return e; } catch { return null; }
  };
  // Pede ao navegador para não apagar os dados quando faltar espaço
  SK.persistStorage = async () => { try { if (navigator.storage && navigator.storage.persist) return await navigator.storage.persist(); } catch {} return false; };
})(window.SK);
