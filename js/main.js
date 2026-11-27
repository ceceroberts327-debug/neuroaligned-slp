(function () {
  const toggle = document.querySelector(".menu-toggle");
  const navWrap = document.querySelector(".nav-wrap");
  if (toggle && navWrap) {
    toggle.addEventListener("click", function () {
      const open = navWrap.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  const form = document.getElementById("request-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const ack = form.querySelector("#ack-private-pay");
      if (ack && !ack.checked) {
        ack.focus();
        alert("Please acknowledge that services are private pay only before submitting.");
        return;
      }
      const success = document.getElementById("form-success");
      if (success) {
        success.classList.add("is-visible");
        success.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      form.reset();
    });
  }
})();
