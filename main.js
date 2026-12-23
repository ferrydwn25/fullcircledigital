// ============================================================
// KONFIGURASI FULLCIRCLE DIGITAL
// TODO: isi nomor WA resmi FullCircle (format internasional tanpa "+", contoh: "6281234567890").
// Selama kosong, form konsultasi hanya menampilkan pesan tersusun + tombol salin,
// dan tombol kirim WhatsApp disembunyikan.
const WA_NUMBER = ""; // TODO: isi nomor WA resmi FullCircle
// ============================================================

(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var form = document.getElementById("consultForm");
  if (!form) return;

  var result = document.getElementById("waResult");
  var text = document.getElementById("waText");
  var send = document.getElementById("waSend");
  var copyBtn = document.getElementById("waCopy");
  var status = document.getElementById("waStatus");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var nama = document.getElementById("fNama").value.trim();
    var butuh = document.getElementById("fButuh").value.trim();
    var cerita = document.getElementById("fCerita").value.trim();

    if (!nama || !butuh) {
      status.textContent = "";
      result.hidden = false;
      text.value = "Mohon isi nama/brand dan pilih kebutuhan utama dulu, supaya pesannya lengkap.";
      send.hidden = true;
      return;
    }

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

    if (WA_NUMBER) {
      send.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(message);
      send.hidden = false;
    } else {
      send.hidden = true;
      status.textContent = "Nomor WhatsApp resmi belum diisi, jadi untuk sekarang salin pesan ini lalu kirim via DM Instagram @fullcircledigital_id.";
    }
    text.focus();
    text.select();
  });

  copyBtn.addEventListener("click", function () {
    if (!text.value) return;
    var done = function () { status.textContent = "Pesan tersalin. Tempel di WhatsApp atau DM Instagram @fullcircledigital_id."; };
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
