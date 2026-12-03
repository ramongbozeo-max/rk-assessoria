/*
  Modo de edição visual da RK.
  Só liga quando o endereço termina em ?editar (ex.: index.html?editar).
  Para quem visita o site normalmente, este arquivo não faz nada.
  As mudanças ficam só no seu navegador até você clicar em "Baixar página editada".
*/
(function () {
  if (!/[?&]editar\b/.test(location.search)) return;

  var SELETOR = "h1, h2, h3, p, li, summary, .kicker, .card span.ver, a.botao, .valor, .numeros strong, .numeros span, .passos strong, .passos span.texto, .numero-caminho, blockquote";
  var nomeArquivo = (location.pathname.split("/").pop() || "index.html");
  if (!/\.html$/.test(nomeArquivo)) nomeArquivo = "index.html";

  var estilo = document.createElement("style");
  estilo.id = "rk-editor-estilo";
  estilo.textContent =
    "[data-rk-editavel]{outline:1px dashed rgba(201,161,74,.7);outline-offset:2px;cursor:text}" +
    "[data-rk-editavel]:hover{outline:2px solid #c9a14a}" +
    "[data-rk-editavel]:focus{outline:2px solid #e6c77f;background:rgba(230,199,127,.12)}" +
    "#rk-editor-barra{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#0c0c0c;color:#f1ece0;" +
    "border-top:2px solid #c9a14a;padding:12px 16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;" +
    "font:15px/1.4 'Segoe UI',system-ui,sans-serif;box-shadow:0 -6px 20px rgba(0,0,0,.35)}" +
    "#rk-editor-barra strong{color:#e6c77f}" +
    "#rk-editor-barra button{font:inherit;font-weight:700;border-radius:6px;padding:9px 16px;cursor:pointer;border:2px solid #c9a14a}" +
    "#rk-editor-barra .principal{background:#c9a14a;color:#0c0c0c}" +
    "#rk-editor-barra .secundario{background:transparent;color:#e6c77f}" +
    "#rk-editor-barra span{flex:1 1 260px}" +
    ".wa-flutuante{display:none!important}" +
    "body{padding-bottom:90px}";
  document.head.appendChild(estilo);

  // Links não devem abrir enquanto você edita.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a");
    if (a && !e.target.closest("#rk-editor-barra")) e.preventDefault();
  }, true);

  // Liga a edição nos textos.
  document.querySelectorAll(SELETOR).forEach(function (el) {
    if (el.closest("#rk-editor-barra") || el.closest("script")) return;
    // Não liga num item que já está dentro de outro editável (evita edição dupla).
    if (el.parentElement && el.parentElement.closest("[data-rk-editavel]")) return;
    el.setAttribute("contenteditable", "true");
    el.setAttribute("data-rk-editavel", "");
    el.setAttribute("spellcheck", "true");
  });

  // Ao colar, entra só o texto (sem formatação de outro site ou do Word).
  document.addEventListener("paste", function (e) {
    if (!e.target.closest || !e.target.closest("[data-rk-editavel]")) return;
    e.preventDefault();
    var texto = (e.clipboardData || window.clipboardData).getData("text/plain");
    document.execCommand("insertText", false, texto);
  });

  var alterado = false;
  document.addEventListener("input", function () { alterado = true; });
  window.addEventListener("beforeunload", function (e) {
    if (alterado) { e.preventDefault(); e.returnValue = ""; }
  });

  var barra = document.createElement("div");
  barra.id = "rk-editor-barra";
  barra.innerHTML =
    "<span><strong>Modo de edição.</strong> Clique em qualquer texto com borda dourada e escreva. " +
    "Não use travessão (o traço longo). Depois clique em Baixar.</span>" +
    "<button type='button' class='secundario' id='rk-desfazer'>Desfazer tudo</button>" +
    "<button type='button' class='principal' id='rk-baixar'>Baixar página editada</button>";
  document.body.appendChild(barra);

  document.getElementById("rk-desfazer").addEventListener("click", function () {
    if (confirm("Desfazer todas as mudanças desta página?")) { alterado = false; location.reload(); }
  });

  document.getElementById("rk-baixar").addEventListener("click", function () {
    if (document.body.innerText.indexOf(String.fromCharCode(8212)) !== -1 &&
        !confirm("Há um travessão (traço longo) no texto. A regra da RK é não usar. Baixar mesmo assim?")) return;

    var copia = document.documentElement.cloneNode(true);
    copia.querySelectorAll("#rk-editor-barra, #rk-editor-estilo").forEach(function (n) { n.remove(); });
    copia.querySelectorAll("[data-rk-editavel]").forEach(function (n) {
      n.removeAttribute("contenteditable");
      n.removeAttribute("data-rk-editavel");
      n.removeAttribute("spellcheck");
    });
    copia.querySelectorAll("details[open]").forEach(function (d) { d.removeAttribute("open"); });

    // Mantém as perguntas frequentes que o Google lê iguais às que aparecem na página.
    var faqScript = Array.prototype.find.call(copia.querySelectorAll('script[type="application/ld+json"]'),
      function (s) { return s.textContent.indexOf('"FAQPage"') !== -1; });
    var perguntas = copia.querySelectorAll("#duvidas details");
    if (faqScript && perguntas.length) {
      var dados = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [] };
      perguntas.forEach(function (d) {
        var q = d.querySelector("summary"), r = d.querySelector("p");
        if (q && r) dados.mainEntity.push({ "@type": "Question", "name": q.textContent.trim(),
          "acceptedAnswer": { "@type": "Answer", "text": r.textContent.trim() } });
      });
      faqScript.textContent = "\n  " + JSON.stringify(dados, null, 2).replace(/\n/g, "\n  ") + "\n  ";
    }

    var html = "<!doctype html>\n" + copia.outerHTML + "\n";
    var blob = new Blob([html], { type: "text/html;charset=utf-8" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = nomeArquivo;
    document.body.appendChild(link);
    link.click();
    link.remove();
    alterado = false;
    alert("Pronto! O arquivo " + nomeArquivo + " foi baixado.\n\nPara publicar: no GitHub, abra o repositório rk-assessoria, clique em Add file > Upload files, arraste este arquivo e clique em Commit changes. Ou peça para o Claude publicar.");
  });
})();
