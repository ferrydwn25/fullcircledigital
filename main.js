// Form konsultasi FullCircle Digital.
// Submit menyusun email ke marketing@fullcircledigital.cv (routing Cloudflare
// ke Gmail Ferry). Tombol utama membuka mailto dengan subject dan body
// terisi; tombol salin jadi cadangan kalau aplikasi email tidak terbuka.
const CONSULT_EMAIL = "marketing@fullcircledigital.cv";

(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var track = document.getElementById("workTrack");
  if (track) {
    var step = function () {
      var card = track.querySelector(".work-card");
      return card ? card.getBoundingClientRect().width + 20 : 420;
    };
    var prev = document.getElementById("workPrev");
    var next = document.getElementById("workNext");
    if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    if (next) next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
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
