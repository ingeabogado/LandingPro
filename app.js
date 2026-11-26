/* Vértice Asesores — interactividad vanilla (sin dependencias) */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  // Año dinámico en el footer
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Menú móvil
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menú");
      });
    });
  }

  // Acordeón FAQ (uno abierto a la vez)
  document.querySelectorAll(".acc-item").forEach(function (item) {
    var btn = item.querySelector(".acc-btn");
    var panel = item.querySelector(".acc-panel");
    if (!btn || !panel) return;
    btn.addEventListener("click", function () {
      var willOpen = btn.getAttribute("aria-expanded") !== "true";
      document.querySelectorAll(".acc-item").forEach(function (other) {
        other.querySelector(".acc-btn").setAttribute("aria-expanded", "false");
        other.querySelector(".acc-panel").hidden = true;
      });
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      panel.hidden = !willOpen;
    });
  });

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // Formulario demo (no envía nada)
  var form = document.getElementById("contact-form");
  if (form) {
    var errBox = document.getElementById("form-error");
    var doneBox = document.getElementById("form-done");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nombre = form.nombre.value.trim();
      var email = form.email.value.trim();
      var empresa = form.empresa.value.trim();
      var msg = form.mensaje.value.trim();
      var err = "";
      if (!nombre || !email || !empresa || !msg) {
        err = "Completa todos los campos para continuar.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        err = "Revisa el correo: no tiene un formato válido.";
      }
      if (errBox) {
        errBox.textContent = err;
        errBox.hidden = !err;
      }
      if (err) return;
      form.querySelectorAll("input, textarea, button[type=submit]").forEach(function (el) {
        el.disabled = true;
      });
      if (doneBox) doneBox.hidden = false;
      if (doneBox && doneBox.scrollIntoView) doneBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  // Auto-ajuste de altura cuando vive en un iframe (demo embebida)
  if (window.parent !== window) {
    var postHeight = function () {
      window.parent.postMessage(
        { landingHeight: document.documentElement.scrollHeight },
        window.location.origin
      );
    };
    if ("ResizeObserver" in window) {
      new ResizeObserver(postHeight).observe(document.body);
    }
    window.addEventListener("load", postHeight);
    window.addEventListener("resize", postHeight);
  }
})();
