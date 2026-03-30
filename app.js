(function () {
  var nameInput = document.getElementById("nameInput");
  var numberInput = document.getElementById("numberInput");
  var monthInput = document.getElementById("monthInput");
  var yearInput = document.getElementById("yearInput");
  var cvcInput = document.getElementById("cvcInput");
  var cardForm = document.getElementById("cardForm");
  var thankYou = document.getElementById("thankYou");
  var continueBtn = document.getElementById("continueBtn");

  var cardNameOut = document.getElementById("cardNameOut");
  var cardNumOut = document.getElementById("cardNumOut");
  var cardMonthOut = document.getElementById("cardMonthOut");
  var cardYearOut = document.getElementById("cardYearOut");
  var cardCvcOut = document.getElementById("cardCvcOut");

  numberInput.addEventListener("input", function () {
    let raw = this.value.replace(/\D/g, "").slice(0, 16); // only numbers, max 16 digits
    let formatted = raw.match(/.{1,4}/g);
    this.value = formatted ? formatted.join(" ") : raw;
  });

   nameInput.addEventListener("input", function(){
  if (/^[a-zA-Z\s]+$/.test(nameInput.value.trim())) {
    clearErr(nameInput);
  }
});

  /* =========================
     Error Handling
  ========================= */

  function getContainer(el) {
    return (
      el.closest(".form-group") ||
      el.closest(".date-container") ||
      el.closest(".cvc-container")
    );
  }

  function showError(el, type) {
    var c = getContainer(el);
    if (!c) return;
    var err = c.querySelector(".error." + type);
    if (err) err.classList.add("visible");
    el.classList.add("input-error");
  }

  function clearErr(el) {
    var c = getContainer(el);
    if (!c) return;
    c.querySelectorAll(".error").forEach(function (e) {
      e.classList.remove("visible");
    });
    el.classList.remove("input-error");
  }

  /* =========================
     UI Toggle
  ========================= */

  function showThankYou() {
    cardForm.classList.add("hidden");
    thankYou.classList.remove("visible");
    void thankYou.offsetWidth;
    thankYou.classList.add("visible");
  }

  function showForm() {
    thankYou.classList.remove("visible");
    cardForm.classList.remove("hidden");
  }

  /* =========================
     Submit Handler
  ========================= */

  cardForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true;

    // ✅ CLEAR ALL ERRORS FIRST
    [nameInput,numberInput, monthInput, yearInput, cvcInput].forEach(
      function (inp) {
        clearErr(inp);
      },
    );

 

    if (!nameInput.value.trim()) {
      showError(nameInput, "empty");
      ok = false;
    } else if (!/^[a-zA-Z\s]+$/.test(nameInput.value.trim())) {
      showError(nameInput, "invalid");
      ok = false;
    }

    var rawNum = numberInput.value.replace(/\D/g, "");
    if (!rawNum) {
      showError(numberInput, "empty");
      ok = false;
    } else if (!/^\d{16}$/.test(rawNum)) {
      showError(numberInput, "invalid");
      ok = false;
    }

    if (!monthInput.value.trim()) {
      showError(monthInput, "empty");
      ok = false;
    } else if (
      !/^\d{1,2}$/.test(monthInput.value) ||
      +monthInput.value < 1 ||
      +monthInput.value > 12
    ) {
      showError(monthInput, "invalid");
      ok = false;
    }

    if (!yearInput.value.trim()) {
      showError(yearInput, "empty");
      ok = false;
    } else if (!/^\d{2}$/.test(yearInput.value)) {
      showError(yearInput, "invalid");
      ok = false;
    }

    if (!cvcInput.value.trim()) {
      showError(cvcInput, "empty");
      ok = false;
    } else if (!/^\d{3}$/.test(cvcInput.value)) {
      showError(cvcInput, "invalid");
      ok = false;
    }

    if (ok) {
      // ✅ ONLY update here
      cardNameOut.textContent = nameInput.value.trim().toUpperCase();
      cardNumOut.textContent = rawNum.match(/.{1,4}/g).join(" ");
      cardMonthOut.textContent = monthInput.value.padStart(2, "0");
      cardYearOut.textContent = yearInput.value;
      cardCvcOut.textContent = cvcInput.value;

      showThankYou();
    }
  });

  /* =========================
     Continue Button
  ========================= */

  continueBtn.addEventListener("click", function () {
    [numberInput, monthInput, yearInput, cvcInput].forEach(
      function (inp) {
        inp.value = "";
        clearErr(inp);
      },
    );

    cardNameOut.textContent = "JANE APPLESEED";
    cardNumOut.textContent = "0000 0000 0000 0000";
    cardMonthOut.textContent = "00";
    cardYearOut.textContent = "00";
    cardCvcOut.textContent = "000";

    showForm();
  });
})();
