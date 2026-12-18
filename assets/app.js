// Monta a página inicial e as páginas de projeto, em português ou inglês.
// O conteúdo de cada projeto fica em assets/projetos/<slug>.js, a versão em inglês em
// assets/projetos/en/<slug>.js e a ordem em assets/projetos/ordem.js.
// Não é preciso editar este arquivo para mudar conteúdo.

var PROJETOS_POR_SLUG = {};
var TRADUCOES = {};
var PROJETOS_CARREGADOS = [];
function registrarProjeto(p) { PROJETOS_POR_SLUG[p.slug] = p; }
function registrarTraducao(slug, t) { TRADUCOES[slug] = t; }

// ------------------------------------------------------------------ idioma ---
// Ordem: ?lang= na URL, escolha salva no navegador, idioma do navegador.
function lerIdiomaSalvo() { try { return localStorage.getItem("idioma"); } catch (e) { return null; } }
function salvarIdioma(l) { try { localStorage.setItem("idioma", l); } catch (e) {} }
var IDIOMA = (function () {
  var q = new URLSearchParams(location.search).get("lang");
  if (q === "pt" || q === "en") { salvarIdioma(q); return q; }
  var s = lerIdiomaSalvo();
  if (s === "pt" || s === "en") return s;
  return /^pt/i.test(navigator.language || "pt") ? "pt" : "en";
})();

var TEXTOS = {
  pt: {
    lang: "pt-BR",
    tituloSite: "Dianlucca Belletti | Projetos de automação e BI",
    descricao: "Projetos de automação financeira e painéis de BI, com o problema, a solução e o resultado de cada um.",
    subtitulo: "Automação financeira e BI",
    inicio: "Dianlucca Belletti, página inicial",
    contato: "Contato",
    curriculo: "Currículo",
    tituloHero: "Dianlucca Belletti, projetos de automação financeira e BI",
    resumoPortfolio: "Resumo do portfólio",
    projetosTitulo: "Projetos",
    conversar: "Vamos conversar?",
    conversarTexto: "Posso mostrar como a rotina funciona e como adaptar a ideia para a sua área financeira.",
    falarLinkedin: "Falar comigo no LinkedIn",
    baixarCurriculo: "Baixar currículo (PDF)",
    rodape: "Todos os números, nomes e telas deste site são fictícios ou foram alterados para preservar a confidencialidade dos clientes.",
    idioma: "Idioma",
    projeto: "projeto", projetos: "projetos",
    emResumo: "Em resumo",
    tipoSolucao: "tipo de solução", tiposSolucao: "tipos de solução",
    ferramentasMin: "ferramentas",
    ferramentasProjeto: "Ferramentas do projeto", ferramentasMaisUsadas: "Ferramentas mais usadas",
    resultado: "Resultado",
    verProjeto: "Ver projeto",
    verDetalhes: "Ver detalhes",
    capaAlt: "Resumo do projeto",
    naoEncontrado: "Projeto não encontrado",
    naoEncontradoTexto: 'O endereço pode estar incompleto. Volte para a <a href="./">lista de projetos</a>.',
    cliente: "Cliente",
    ferramentas: "Ferramentas",
    oProblema: "O problema",
    comoFunciona: "Como funciona",
    antesEDepois: "Antes e depois",
    indicador: "Indicador", antes: "Antes", depois: "Depois",
    resultadoBloco: "Resultado",
    desafios: "Desafios e decisões",
    detalhesTecnicos: "Detalhes técnicos",
    imagemAIncluir: "Imagem a incluir em assets/img",
    notaPadrao: "Dados, nomes e telas fictícios. A estrutura e a lógica refletem o projeto real.",
    anterior: "Anterior", proximo: "Próximo",
    voceEsta: "Você está em",
    outrosProjetos: "Outros projetos"
  },
  en: {
    lang: "en",
    tituloSite: "Dianlucca Belletti | Automation and BI projects",
    descricao: "Finance automation projects and BI dashboards, with the problem, the solution and the result of each one.",
    subtitulo: "Finance automation and BI",
    inicio: "Dianlucca Belletti, home page",
    contato: "Contact",
    curriculo: "Resume",
    tituloHero: "Dianlucca Belletti, finance automation and BI projects",
    resumoPortfolio: "Portfolio summary",
    projetosTitulo: "Projects",
    conversar: "Let's talk",
    conversarTexto: "I can walk you through how each routine works and how to adapt the idea to your finance team.",
    falarLinkedin: "Message me on LinkedIn",
    baixarCurriculo: "Download resume (PDF)",
    rodape: "All numbers, names and screens on this site are fictional or have been changed to protect client confidentiality.",
    idioma: "Language",
    projeto: "project", projetos: "projects",
    emResumo: "At a glance",
    tipoSolucao: "type of solution", tiposSolucao: "types of solution",
    ferramentasMin: "tools",
    ferramentasProjeto: "Project tools", ferramentasMaisUsadas: "Most used tools",
    resultado: "Result",
    verProjeto: "View project",
    verDetalhes: "See details",
    capaAlt: "Project summary",
    naoEncontrado: "Project not found",
    naoEncontradoTexto: 'The address may be incomplete. Go back to the <a href="./">project list</a>.',
    cliente: "Client",
    ferramentas: "Tools",
    oProblema: "The problem",
    comoFunciona: "How it works",
    antesEDepois: "Before and after",
    indicador: "Metric", antes: "Before", depois: "After",
    resultadoBloco: "Results",
    desafios: "Challenges and decisions",
    detalhesTecnicos: "Technical details",
    imagemAIncluir: "Image to be added in assets/img",
    notaPadrao: "Fictional data, names and screens. The structure and logic reflect the real project.",
    anterior: "Previous", proximo: "Next",
    voceEsta: "You are here",
    outrosProjetos: "Other projects"
  }
};
function T(chave) { return TEXTOS[IDIOMA][chave]; }

// Versão do projeto no idioma atual. Campos sem tradução ficam em português.
// A área original é guardada para escolher o ícone e a cor.
function noIdioma(p) {
  var o = {}, k;
  for (k in p) o[k] = p[k];
  o.areaBase = p.area;
  var t = IDIOMA === "en" ? TRADUCOES[p.slug] : null;
  if (t) for (k in t) o[k] = t[k];
  return o;
}

// Link para outra página do site, levando o idioma junto.
function hrefProjeto(slug) {
  return "projeto.html?p=" + encodeURIComponent(slug) + (IDIOMA === "en" ? "&lang=en" : "");
}

// Textos fixos do HTML: elementos com data-i18n (texto) e data-i18n-aria (aria-label).
var CURRICULOS = { pt: null, en: null };
function aplicarTextosFixos() {
  document.documentElement.lang = T("lang");
  document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = T(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", T(el.getAttribute("data-i18n-aria"))); });
  if (document.getElementById("lista")) {
    document.title = T("tituloSite");
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", T("descricao"));
  }
  document.querySelectorAll(".brand").forEach(function (a) { a.setAttribute("href", IDIOMA === "en" ? "./?lang=en" : "./"); });
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === IDIOMA ? "true" : "false");
  });
  // Currículo: em inglês usa assets/curriculo-en.pdf e, se ele não existir, o PDF em português.
  var arquivo = IDIOMA === "en" && CURRICULOS.en ? CURRICULOS.en : CURRICULOS.pt;
  document.querySelectorAll(".cv-link").forEach(function (a) {
    a.hidden = !arquivo;
    if (!arquivo) return;
    a.setAttribute("href", arquivo);
    a.setAttribute("download", arquivo === CURRICULOS.en ? "Resume-Dianlucca-Belletti.pdf" : "Curriculo-Dianlucca-Belletti.pdf");
  });
}

function trocarIdioma(l) {
  if (l === IDIOMA) return;
  IDIOMA = l;
  salvarIdioma(l);
  var u = new URL(location.href);
  if (l === "en") u.searchParams.set("lang", "en"); else u.searchParams.delete("lang");
  history.replaceState(null, "", u.pathname + u.search + u.hash);
  aplicarTextosFixos();
  render(PROJETOS_CARREGADOS);
}

(function () {
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { trocarIdioma(b.getAttribute("data-lang")); });
  });
  aplicarTextosFixos();

  // Esconde os links de currículo enquanto assets/curriculo.pdf não existir.
  function existe(arq) {
    return fetch(arq, { method: "HEAD" }).then(function (r) { return r.ok ? arq : null; }).catch(function () { return null; });
  }
  Promise.all([existe("assets/curriculo.pdf"), existe("assets/curriculo-en.pdf")]).then(function (r) {
    CURRICULOS.pt = r[0]; CURRICULOS.en = r[1];
    aplicarTextosFixos();
  });

  // Carrega o arquivo de cada projeto e a versão em inglês, na ordem definida, e depois desenha a página.
  var slugs = window.ORDEM_PROJETOS || [];
  var pendentes = slugs.length * 2;
  if (!pendentes) return render([]);
  function pronto() {
    if (--pendentes === 0) {
      PROJETOS_CARREGADOS = slugs.map(function (k) { return PROJETOS_POR_SLUG[k]; }).filter(Boolean);
      render(PROJETOS_CARREGADOS);
    }
  }
  slugs.forEach(function (slug) {
    ["assets/projetos/", "assets/projetos/en/"].forEach(function (pasta) {
      var s = document.createElement("script");
      s.src = pasta + encodeURIComponent(slug) + ".js";
      s.onload = s.onerror = pronto;
      document.body.appendChild(s);
    });
  });
})();

// Trechos entre [[ ]] aparecem destacados em amarelo como pendência.
function fmt(text) {
  var safe = String(text == null ? "" : text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  return safe.replace(/\[\[(.+?)\]\]/g, '<mark class="preencher">$1</mark>');
}

function lista(itens, tag) {
  return (itens || []).map(function (i) { return "<" + tag + ">" + fmt(i) + "</" + tag + ">"; }).join("");
}

// Ícones simples (traço) escolhidos pela área do projeto.
var ICONES = {
  tabela: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
  codigo: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
  grafico: '<path d="M4 20V11M10 20V4M16 20v-7M22 20H2"/>',
  faisca: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  documento: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>'
};
function svg(nome) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONES[nome] + "</svg>";
}
function tipoArea(area) {
  var a = String(area || "").toLowerCase();
  if (/power bi|\bbi\b|painel/.test(a)) return { icone: "grafico", cls: "t-bi" };
  if (/python|código|codigo/.test(a)) return { icone: "codigo", cls: "t-python" };
  if (/\bia\b|inteligência|ia /.test(a)) return { icone: "faisca", cls: "t-ia" };
  if (/excel|planilha/.test(a)) return { icone: "tabela", cls: "" };
  return { icone: "documento", cls: "" };
}

// Imagem de capa: problema, solução e resultado. O texto alternativo repete o que está na imagem.
function textoCapa(c) {
  var R = IDIOMA === "en"
    ? { problema: "Problem", solucao: "Solution", resultado: "Result", antes: "before", depois: "after" }
    : { problema: "Problema", solucao: "Solução", resultado: "Resultado", antes: "antes", depois: "depois" };
  return T("capaAlt") + ". " + c.antes + " " + R.antes + ", " + c.depois + " " + R.depois + ", " + c.legenda + ". " +
    R.problema + ": " + c.problema + ". " + R.solucao + ": " + c.solucao + ". " + R.resultado + ": " + c.resultado + ".";
}
function imgCapa(p, carregar) {
  return '<img class="capa" src="assets/img/' + encodeURI(p.capa.imagem) + '" width="1600" height="900" alt="' +
    fmt(textoCapa(p.capa)) + '"' + (carregar ? "" : ' loading="lazy"') + ">";
}

// Quantas colunas usar nos passos para não sobrar um passo sozinho na última linha.
function colunas(n) {
  if (n <= 5) return Math.max(n, 1);
  return n % 3 === 0 ? 3 : 4;
}

function render(ORIGINAIS) {
  var PROJETOS = (ORIGINAIS || []).map(noIdioma);
  function statusTag(p) {
    return p.status ? '<span class="status">' + fmt(p.status) + "</span>" : "";
  }

  // ---------------------------------------------------------- página inicial ---
  var listaEl = document.getElementById("lista");
  if (listaEl) {
    listaEl.classList.toggle("com-capa", PROJETOS.some(function (p) { return p.capa; }));
    listaEl.innerHTML = PROJETOS.map(function (p, i) {
      if (p.capa) {
        return (
          '<article class="card card-capa">' +
            imgCapa(p, i < 2) +
            '<div class="card-capa-foot"><h3><a href="' + hrefProjeto(p.slug) + '">' + fmt(p.titulo) + "</a></h3>" + statusTag(p) +
              '<span class="card-cta">' + T("verDetalhes") + " " + svg("seta") + "</span></div>" +
          "</article>"
        );
      }
      var t = tipoArea(p.areaBase);
      var ferr = (p.ferramentas || []).slice(0, 4).map(function (f) { return "<li>" + fmt(f) + "</li>"; }).join("");
      return (
        '<article class="card">' +
          '<div class="card-top"><span class="ico ' + t.cls + '">' + svg(t.icone) + "</span>" +
            '<span class="chip">' + fmt(p.area) + "</span>" + statusTag(p) + "</div>" +
          '<h3><a href="' + hrefProjeto(p.slug) + '">' + fmt(p.titulo) + "</a></h3>" +
          '<p class="sum">' + fmt(p.resumo) + "</p>" +
          '<div class="gain"><span>' + T("resultado") + '</span><strong>' + fmt(p.resultadoCurto) + "</strong></div>" +
          '<div class="card-foot"><ul class="mini-tools">' + ferr + "</ul>" +
            '<span class="card-cta">' + T("verProjeto") + ' ' + svg("seta") + "</span></div>" +
        "</article>"
      );
    }).join("");
    var n = PROJETOS.length;
    document.getElementById("contagem").textContent = n + " " + (n === 1 ? T("projeto") : T("projetos"));


    // Painel de resumo, calculado a partir dos próprios projetos
    var painel = document.getElementById("painel");
    if (painel && n) {
      var uso = {}, areas = {};
      PROJETOS.forEach(function (p) {
        areas[String(p.area || "").trim()] = 1;
        (p.ferramentas || []).forEach(function (f) { uso[f] = (uso[f] || 0) + 1; });
      });
      var nomes = Object.keys(uso).sort(function (a, b) { return uso[b] - uso[a] || a.localeCompare(b); });
      painel.innerHTML =
        '<div class="panel-left"><p class="panel-title">' + T("emResumo") + '</p>' +
        '<div class="stats">' +
          '<div class="stat"><strong>' + n + "</strong><span>" + (n === 1 ? T("projeto") : T("projetos")) + "</span></div>" +
          '<div class="stat"><strong>' + Object.keys(areas).length + "</strong><span>" + (Object.keys(areas).length === 1 ? T("tipoSolucao") : T("tiposSolucao")) + "</span></div>" +
          '<div class="stat"><strong>' + nomes.length + "</strong><span>" + T("ferramentasMin") + "</span></div>" +
        "</div></div>" +
        '<div class="panel-right"><p class="panel-title">' + (n === 1 ? T("ferramentasProjeto") : T("ferramentasMaisUsadas")) + "</p>" +
        '<div class="panel-tools">' + nomes.slice(0, 12).map(function (f) { return "<span>" + fmt(f) + "</span>"; }).join("") + "</div></div>";
    }
  }

  // ------------------------------------------------------- página de projeto ---
  var alvo = document.getElementById("projeto");
  if (!alvo) return;

  var slug = new URLSearchParams(location.search).get("p");
  var idx = PROJETOS.findIndex(function (p) { return p.slug === slug; });

  if (idx < 0) {
    alvo.innerHTML =
      '<section class="p-head"><h1>' + T("naoEncontrado") + '</h1>' +
      '<p class="lead">' + T("naoEncontradoTexto") + '</p></section>';
    return;
  }

  var p = PROJETOS[idx];
  document.title = p.titulo + " | Dianlucca Belletti";
  var tipo = tipoArea(p.areaBase);

  var linhas = (p.antesDepois || []).map(function (r) {
    return (
      "<tr><td>" + fmt(r[0]) + '</td><td class="antes" data-rotulo="' + T("antes") + '">' + fmt(r[1]) +
      '</td><td class="depois" data-rotulo="' + T("depois") + '">' + fmt(r[2]) + "</td></tr>"
    );
  }).join("");

  var midia = (p.midia || []).map(function (m) {
    var corpo;
    if (!m.arquivo) {
      corpo =
        '<div class="shot"><div class="placeholder"><div><strong>' + fmt(m.legenda) + "</strong>" +
        T("imagemAIncluir") + "</div></div></div>";
    } else if (/\.(mp4|webm)$/i.test(m.arquivo)) {
      corpo = '<div class="shot"><video src="assets/img/' + encodeURI(m.arquivo) + '"' +
        (m.poster ? ' poster="assets/img/' + encodeURI(m.poster) + '"' : "") +
        ' controls preload="metadata" playsinline></video></div>';
    } else {
      corpo = '<div class="shot"><img src="assets/img/' + encodeURI(m.arquivo) + '" alt="' + fmt(m.legenda) + '" loading="lazy"></div>';
    }
    return "<figure>" + corpo + (m.arquivo ? "<figcaption>" + fmt(m.legenda) + "</figcaption>" : "") + "</figure>";
  }).join("");

  var desafios = (p.desafios || []).map(function (d) {
    return '<div class="challenge"><h3>' + fmt(d.titulo) + "</h3><p>" + fmt(d.texto) + "</p></div>";
  }).join("");

  var ant = PROJETOS[idx - 1];
  var prox = PROJETOS[idx + 1];
  function link(q, rotulo) {
    return q
      ? '<a href="' + hrefProjeto(q.slug) + '"><span>' + rotulo + "</span>" + fmt(q.titulo) + "</a>"
      : "";
  }

  function bloco(titulo, html) {
    return html ? '<section class="block"><h2>' + titulo + "</h2>" + html + "</section>" : "";
  }

  var links = (p.links || []).map(function (l) {
    return '<a class="btn btn-primary" href="' + encodeURI(l.url) + '" target="_blank" rel="noopener">' + svg("codigo") + " " + fmt(l.rotulo) + "</a>";
  }).join("");

  var ferr = (p.ferramentas || []).slice(0, 5).map(function (f) { return "<li>" + fmt(f) + "</li>"; }).join("");

  alvo.innerHTML =
    '<nav class="crumbs" aria-label="' + T("voceEsta") + '"><a href="' + (IDIOMA === "en" ? "./?lang=en" : "./") + '">' + T("projetosTitulo") + '</a><span aria-hidden="true">›</span><span>' + fmt(p.titulo) + "</span></nav>" +

    '<section class="p-head">' +
      '<div class="p-tags"><span class="ico ' + tipo.cls + '">' + svg(tipo.icone) + "</span>" +
        '<span class="chip">' + fmt(p.area) + "</span>" + statusTag(p) + "</div>" +
      "<h1>" + fmt(p.titulo) + "</h1>" +
      (p.capa ? '<figure class="p-capa">' + imgCapa(p, true) + "</figure>" : "") +
      '<p class="lead">' + fmt(p.resumo) + "</p>" +
      '<div class="kpis">' +
        '<div class="kpi hot"><span>' + T("resultado") + '</span><strong>' + fmt(p.resultadoCurto) + "</strong></div>" +
        '<div class="kpi"><span>' + T("cliente") + '</span><strong>' + fmt(p.cliente) + "</strong></div>" +
        '<div class="kpi"><span>' + T("ferramentas") + '</span><ul class="mini-tools">' + ferr + "</ul></div>" +
      "</div>" +
      (links ? '<div class="p-links">' + links + "</div>" : "") +
    "</section>" +

    bloco(T("oProblema"), p.problema ? '<div class="prose"><p>' + fmt(p.problema) + "</p></div>" : "") +
    bloco(T("comoFunciona"), p.passos ? '<ol class="steps' + (colunas(p.passos.length) === p.passos.length ? " ln" : "") + '" style="--cols:' + colunas(p.passos.length) + '">' + lista(p.passos, "li") + "</ol>" : "") +
    bloco(T("antesEDepois"),
      (linhas
        ? '<table class="compare"><thead><tr><th scope="col">' + T("indicador") + '</th><th scope="col">' + T("antes") + '</th><th scope="col">' + T("depois") + '</th></tr></thead><tbody>' + linhas + "</tbody></table>"
        : "") +
      (midia ? '<div class="media">' + midia + "</div>" : "")) +
    bloco(T("resultadoBloco"), p.resultados ? '<ul class="wins">' + lista(p.resultados, "li") + "</ul>" : "") +
    bloco(T("desafios"), desafios ? '<div class="challenges">' + desafios + "</div>" : "") +
    bloco(T("ferramentas"), p.ferramentas ? '<ul class="tools">' + lista(p.ferramentas, "li") + "</ul>" : "") +
    (p.tecnico
      ? '<section class="block"><details class="tech"><summary>' + T("detalhesTecnicos") + '</summary><p>' + fmt(p.tecnico) + "</p></details></section>"
      : "") +
    '<section class="block"><p class="note">' +
      fmt(p.nota || T("notaPadrao")) +
    "</p></section>" +
    (ant || prox ? '<nav class="pager" aria-label="' + T("outrosProjetos") + '">' + link(ant, T("anterior")) + link(prox, T("proximo")) + "</nav>" : "");
}
