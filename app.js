/* Central Digital de Negócios · lógica da página.
   Não contém links, telefones nem textos comerciais: tudo vem de config.js. */
(function () {
  "use strict";
  var C = window.CENTRAL_CONFIG;
  if (!C) return;

  /* ---------- Origem / campanha (parâmetros da URL) ---------- */
  var q = new URLSearchParams(location.search);
  function clean(v, max) {
    return (v || "").replace(/[^\p{L}\p{N} _.\-\/]/gu, "").trim().slice(0, max || 60);
  }
  var origem = {
    source: clean(q.get("utm_source"), 40),
    medium: clean(q.get("utm_medium"), 40),
    campaign: clean(q.get("utm_campaign"), 60),
    rep: clean(q.get("rep"), 40),
  };
  var camp = origem.campaign ? C.campanhas[origem.campaign] || null : null;
  var temOrigem = !!(origem.source || origem.medium || origem.campaign || origem.rep);
  var modoEvento = !!(camp && camp.contexto);

  function linhaOrigem() {
    if (!temOrigem || C.mostrarOrigemNaMensagem === false) return "";
    if (camp && camp.ref) {
      // Código neutro: a equipe identifica a origem sem expor cidade/data ao visitante
      return "\n\nRef: " + camp.ref + (origem.rep ? "-" + origem.rep : "");
    }
    var partes = [];
    if (camp) {
      partes.push(camp.nome);
      var local = [camp.cidade, camp.data].filter(Boolean).join(", ");
      if (local) partes[0] += " (" + local + ")";
    } else if (origem.campaign) {
      partes.push("Campanha " + origem.campaign);
    }
    var canal = [C.origens[origem.source] || origem.source, C.meios[origem.medium] || origem.medium]
      .filter(Boolean).join(" ");
    if (canal) partes.push(canal);
    if (origem.rep) partes.push("Representante: " + origem.rep);
    var ref = [origem.campaign, origem.source, origem.medium, origem.rep].filter(Boolean).join("|");
    return "\n\nOrigem: " + partes.join(" · ") + "\nRef: " + ref;
  }

  function mensagem(tipo) {
    var base = (modoEvento ? C.mensagens.evento : C.mensagens.geral)[tipo];
    if (modoEvento) base = base.replace(/\{contexto\}/g, camp.contexto);
    return base + linhaOrigem();
  }
  function waLink(texto) {
    return "https://wa.me/" + String(C.whatsapp.numero).replace(/\D/g, "") + "?text=" + encodeURIComponent(texto);
  }

  /* ---------- Indicadores (sem cookies, sem dados pessoais) ---------- */
  window.dataLayer = window.dataLayer || [];
  function track(evento, extra) {
    var payload = {
      event: evento,
      campaign: origem.campaign || "direto",
      source: origem.source || "",
      medium: origem.medium || "",
      rep: origem.rep || "",
      ts: new Date().toISOString(),
    };
    if (extra) for (var k in extra) payload[k] = extra[k];
    window.dataLayer.push(payload);
    if (C.analytics && C.analytics.endpoint && navigator.sendBeacon) {
      try {
        navigator.sendBeacon(C.analytics.endpoint, new Blob([JSON.stringify(payload)], { type: "text/plain" }));
      } catch (e) {}
    }
  }

  /* ---------- Preenche links a partir da configuração ---------- */
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var url = C.links[a.getAttribute("data-link")];
    if (url) a.href = url;
    else a.hidden = true; // nunca publicar botão quebrado
  });
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = waLink(mensagem(a.getAttribute("data-wa")));
  });
  document.querySelectorAll("[data-track]").forEach(function (el) {
    el.addEventListener("click", function () { track(el.getAttribute("data-track")); });
  });

  /* ---------- Selo do evento ---------- */
  if (camp && camp.selo) {
    var chip = document.getElementById("event-chip");
    chip.textContent = camp.selo;
    chip.hidden = false;
  }
  var mt = document.getElementById("mars-text");
  if (mt) mt.textContent = C.gestao.texto;

  /* ---------- Seletor de sites institucionais ---------- */
  var sheet = document.getElementById("sites-sheet");
  document.getElementById("open-sites").addEventListener("click", function () {
    if (sheet.showModal) sheet.showModal(); else window.open(C.links.siteStelmat, "_blank", "noopener");
  });
  document.getElementById("close-sites").addEventListener("click", function () { sheet.close(); });
  sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.close(); });
  sheet.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setTimeout(function () { sheet.close(); }, 150); });
  });

  /* ---------- Formulário opcional → WhatsApp (nada é armazenado) ---------- */
  var sel = document.getElementById("interesse");
  (C.interesses || []).forEach(function (t) {
    var o = document.createElement("option"); o.value = o.textContent = t; sel.appendChild(o);
  });
  var form = document.getElementById("form");
  var err = document.getElementById("form-error");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var v = function (k) { return String(d.get(k) || "").trim(); };
    if (!v("nome") || !v("empresa")) { err.hidden = false; return; }
    err.hidden = true;
    var linhas = [
      modoEvento ? mensagem("atendimento").split("\n\n")[0] : C.mensagens.geral.atendimento,
      "",
      "Nome: " + v("nome"),
      "Empresa/instituição: " + v("empresa"),
    ];
    if (v("cargo")) linhas.push("Cargo: " + v("cargo"));
    if (v("whatsapp")) linhas.push("WhatsApp: " + v("whatsapp"));
    if (v("cidade")) linhas.push("Cidade/UF: " + v("cidade"));
    if (v("interesse")) linhas.push("Interesse: " + v("interesse"));
    if (v("obs")) linhas.push("Observações: " + v("obs"));
    track("envio_formulario_whatsapp", { interesse: v("interesse") || "" });
    window.open(waLink(linhas.join("\n") + linhaOrigem()), "_blank", "noopener");
  });

  /* ---------- Acesso ---------- */
  track("acesso_central");

  // Exposto apenas para testes automatizados
  window.__central = { mensagem: mensagem, waLink: waLink, origem: origem, modoEvento: modoEvento };
})();
