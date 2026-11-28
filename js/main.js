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
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      const ack = form.querySelector("#ack-private-pay");
      if (ack && !ack.checked) {
        ack.focus();
        alert("Please acknowledge that services are private pay only before submitting.");
        return;
      }

      const services = Array.from(
        form.querySelectorAll('input[name="services"]:checked')
      ).map(function (el) {
        return el.value;
      });
      if (services.length === 0) {
        alert("Please select at least one type of service sought.");
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const success = document.getElementById("form-success");
      const errorBox = document.getElementById("form-error");
      if (errorBox) {
        errorBox.hidden = true;
        errorBox.classList.remove("is-visible");
      }
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending…";
      }

      const payload = {
        patient_name: form.patient_name.value.trim(),
        phone: form.phone.value.trim(),
        address: form.address.value.trim(),
        email: form.email.value.trim(),
        services: services.join(", "),
        notes: form.notes.value.trim(),
        ack_private_pay: ack && ack.checked ? "yes" : "no",
        _subject: "NeuroAligned SLP — Request Services",
        _template: "table",
        _replyto: form.email.value.trim(),
      };

      try {
        const res = await fetch(
          "https://formsubmit.co/ajax/chasity.roberts@neuroalignedslp.com",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(payload),
          }
        );
        if (!res.ok) {
          throw new Error("FormSubmit returned " + res.status);
        }
        if (success) {
          success.classList.add("is-visible");
          success.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        form.reset();
      } catch (err) {
        if (errorBox) {
          errorBox.hidden = false;
          errorBox.classList.add("is-visible");
          errorBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        } else {
          alert(
            "We could not send your request. Please call 805-364-2418 or email chasity.roberts@neuroalignedslp.com."
          );
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Submit request";
        }
      }
    });
  }
})();
