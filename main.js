// Form konsultasi FullCircle Digital.
// Submit menyusun email ke marketing@fullcircledigital.cv (routing Cloudflare
// ke Gmail Ferry). Tombol utama membuka mailto dengan subject dan body
// terisi; tombol salin jadi cadangan kalau aplikasi email tidak terbuka.
const CONSULT_EMAIL = "marketing@fullcircledigital.cv";

(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var appsTrack = document.getElementById("appsTrack");
  if (appsTrack) {
    var appsCards = Array.prototype.slice.call(appsTrack.querySelectorAll(".app-card"));
    var appsPrev = document.querySelector("[data-apps-prev]");
    var appsNext = document.querySelector("[data-apps-next]");
    var appsStatus = document.querySelector("[data-apps-status]");
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var appsIndex = 0;
    var appsTicking = false;

    function appsStep() {
      if (!appsCards.length) return 0;
      var gap = parseFloat(window.getComputedStyle(appsTrack).columnGap) || 24;
      return appsCards[0].getBoundingClientRect().width + gap;
    }

    function appsRender() {
      if (appsStatus) appsStatus.textContent = (appsIndex + 1) + " dari " + appsCards.length;
      if (appsPrev) appsPrev.disabled = appsIndex <= 0;
      if (appsNext) appsNext.disabled = appsIndex >= appsCards.length - 1;
    }

    function appsGo(index) {
      appsIndex = Math.max(0, Math.min(index, appsCards.length - 1));
      appsTrack.scrollTo({
        left: appsIndex * appsStep(),
        behavior: reduceMotion.matches ? "auto" : "smooth"
      });
      appsRender();
    }

    if (appsPrev) appsPrev.addEventListener("click", function () { appsGo(appsIndex - 1); });
    if (appsNext) appsNext.addEventListener("click", function () { appsGo(appsIndex + 1); });

    appsTrack.addEventListener("scroll", function () {
      if (appsTicking) return;
      appsTicking = true;
      window.requestAnimationFrame(function () {
        var step = appsStep();
        if (step) {
          appsIndex = Math.max(0, Math.min(Math.round(appsTrack.scrollLeft / step), appsCards.length - 1));
          appsRender();
        }
        appsTicking = false;
      });
    }, { passive: true });

    window.addEventListener("resize", appsRender);
    appsRender();
  }

  var form = document.getElementById("consultForm");
  if (!form) return;

  var result = document.getElementById("mailResult");
  var text = document.getElementById("mailText");
  var send = document.getElementById("mailSend");
  var copyBtn = document.getElementById("mailCopy");
  var status = document.getElementById("mailStatus");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var nama = document.getElementById("fNama").value.trim();
    var butuh = document.getElementById("fButuh").value.trim();
    var cerita = document.getElementById("fCerita").value.trim();

    if (!nama || !butuh) {
      status.textContent = "";
      result.hidden = false;
      text.value = "Mohon isi nama/brand dan pilih kebutuhan utama dulu, supaya emailnya lengkap.";
      send.hidden = true;
      return;
    }

    var subject = "Mini-audit gratis untuk " + nama;
    var lines = [
      "Halo FullCircle Digital, saya " + nama + ".",
      "Kebutuhan: " + butuh + "."
    ];
    if (cerita) lines.push("Kondisi brand saya: " + cerita);
    lines.push("Saya mau minta mini-audit gratis. Terima kasih.");

    var message = lines.join("\n");
    text.value = message;
    result.hidden = false;
    status.textContent = "";
    send.href = "mailto:" + CONSULT_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(message);
    send.hidden = false;
    text.focus();
    text.select();
  });

  copyBtn.addEventListener("click", function () {
    if (!text.value) return;
    var done = function () { status.textContent = "Isi pesan tersalin. Tempel di email ke " + CONSULT_EMAIL + " atau DM Instagram @fullcircledigital_id."; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text.value).then(done, function () {
        text.select();
        document.execCommand("copy");
        done();
      });
    } else {
      text.select();
      document.execCommand("copy");
      done();
    }
  });
})();
