(function () {
  // Detail produk
  var d = document.getElementById("detail");
  function isi(id, teks) { document.getElementById(id).textContent = teks; }
  function daftar(id, data) {
    var ul = document.getElementById(id);
    ul.textContent = "";
    JSON.parse(data).forEach(function (t) { var li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
  }
  if (d.showModal) {
    document.querySelectorAll(".buka").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        var s = a.dataset, img = d.querySelector(".d-foto img");
        img.src = a.href;
        img.alt = "Brosur " + s.nama + " Griya Konstruksi";
        d.querySelector(".d-foto").href = a.href;
        isi("d-label", s.label); isi("d-nama", s.nama); isi("d-ket", s.ket);
        daftar("d-spek", s.spek); daftar("d-unggul", s.unggul);
        document.getElementById("d-wa").href = a.parentNode.querySelector(".tanya").href;
        d.showModal();
        d.scrollTop = 0;
        document.documentElement.classList.add("kunci");
      });
    });
    d.querySelector(".tutup").addEventListener("click", function () { d.close(); });
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
    d.addEventListener("close", function () { document.documentElement.classList.remove("kunci"); });
  }

  // Saringan katalog
  var tombol = document.querySelectorAll("[data-filter]");
  if (!tombol.length) return;
  function saring(k) {
    tombol.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.filter === k)); });
    document.querySelectorAll("#produk .card").forEach(function (c) {
      c.hidden = k !== "semua" && c.dataset.kategori !== k;
    });
  }
  tombol.forEach(function (b) { b.addEventListener("click", function () { saring(b.dataset.filter); }); });
  function dariAlamat() {
    var k = location.hash.slice(1);
    if (document.querySelector('[data-filter="' + CSS.escape(k) + '"]')) saring(k);
  }
  window.addEventListener("hashchange", dariAlamat);
  dariAlamat();
})();
