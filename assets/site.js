/* Funções do site da RK: menu do celular e consulta rápida pelo WhatsApp. */
(function () {
  var WHATSAPP = "5522998836132";

  // Menu do celular
  var botao = document.querySelector(".menu-botao");
  var menu = document.querySelector("nav.menu");
  if (botao && menu) {
    botao.addEventListener("click", function () {
      var aberto = menu.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        menu.classList.remove("aberto");
        botao.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Consulta rápida: monta a mensagem e abre o WhatsApp
  var form = document.getElementById("form-consulta");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var partes = [
        "Olá, quero um diagnóstico sem compromisso.",
        "Serviço: " + d.get("servico"),
        "Situação: " + d.get("situacao"),
        "Cidade: " + d.get("cidade"),
        "Quando preciso: " + d.get("urgencia")
      ];
      if (d.get("nome")) partes.push("Meu nome: " + d.get("nome"));
      window.location.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(partes.join("\n"));
    });
  }
})();
