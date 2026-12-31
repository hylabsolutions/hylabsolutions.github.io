(function () {
  var cfg = window.HYLAB || {};
  var button = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".primary-nav");

  var labels = document.documentElement.lang === "fr" ? ["Ouvrir le menu", "Fermer le menu"] : ["Open navigation", "Close navigation"];

  function setMenu(open) {
    nav.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? labels[1] : labels[0]);
  }
  if (button && nav) {
    button.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); button.focus(); }
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Contact links: the address comes from config.js, the subject and questions from the link itself. */
  document.querySelectorAll("[data-mail]").forEach(function (link) {
    if (!cfg.email) return;
    var body = (link.dataset.body || "").split("|").join("\r\n\r\n");
    link.href = "mailto:" + cfg.email + "?subject=" + encodeURIComponent(link.dataset.mail) + (body ? "&body=" + encodeURIComponent(body) : "");
  });
  ["linkedin", "form"].forEach(function (key) {
    var link = document.querySelector("[data-" + key + "]");
    if (link && cfg[key]) { link.href = cfg[key]; link.hidden = false; }
  });
})();
