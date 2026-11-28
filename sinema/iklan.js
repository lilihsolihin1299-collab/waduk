const SMARTLINK_HALAMAN_AWAL = "https://uplcm.com/4/12287946";
const POPUNDER_PLAY_1 = "12287947";
const SMARTLINK_PLAY_2 = "https://uplcm.com/4/12287946";
const JEDA_OVERLAY_DETIK = 10;

(function () {
  let popunderDimuat = false;
  let mauMain = false;
  let ulang = null;
  let tenang = 0;
  let waktuSembunyi = -10000;
  let hitung = false;
  let overlayJeda = false;
  let detikTonton = 0;
  let waktuTerakhir = 0;
  let lanjut = false;
  let lanjutSampai = 0;
  let dariJeda = false;
  let jaga = null;
  let stabil = 0;
  const sudahAwal = {};
  window.tahanVideo = () => dariJeda && lanjut && performance.now() <= lanjutSampai;
  window.sedangLanjut = () => lanjut && performance.now() <= lanjutSampai;

  function bukaLink(url) {
    if (url && url.trim()) window.open(url.trim(), "_blank", "noopener");
  }

  function paksaMain() {
    pPlay.hidden = true;
    pv.setAttribute("controls", "");
    pv.play().catch(() => {
      pv.muted = true;
      pv.play().catch(() => {});
    });
  }

  function muatPopunder() {
    if (popunderDimuat || !POPUNDER_PLAY_1.trim()) return;
    popunderDimuat = true;
    const s = document.createElement("script");
    s.src = "https://al5sm.com/tag.min.js";
    s.async = true;
    s.dataset.zone = POPUNDER_PLAY_1.trim();
    document.body.appendChild(s);
  }

  const bukaAsli = window.bukaVideo;
  if (typeof bukaAsli !== "function") return;

  window.bukaVideo = function (id) {
    mauMain = false;
    hitung = false;
    overlayJeda = false;
    detikTonton = 0;
    lanjut = false;
    pPlay.classList.remove("jeda");
    bukaAsli(id);
    if (!sudahAwal[id]) {
      sudahAwal[id] = true;
      bukaLink(SMARTLINK_HALAMAN_AWAL);
    }
    muatPopunder();
  };

  document.addEventListener("click", function (e) {
    const tombol = e.target.closest(".p-play");
    if (!tombol || !sedang) return;
    dariJeda = overlayJeda;
    mauMain = true;
    hitung = true;
    overlayJeda = false;
    detikTonton = 0;
    waktuTerakhir = pv.currentTime || 0;
    pPlay.classList.remove("jeda");
    lanjut = true;
    lanjutSampai = performance.now() + 120000;
    stabil = 0;
    mulaiJaga();
    bukaLink(SMARTLINK_PLAY_2);
    paksaMain();
  }, true);

  function berhenti() {
    clearInterval(ulang);
    ulang = null;
  }

  function mulaiJaga() {
    clearInterval(jaga);
    jaga = setInterval(() => {
      if (!lanjut || performance.now() > lanjutSampai) {
        lanjut = false;
        clearInterval(jaga);
        jaga = null;
        return;
      }
      if (document.hidden) { stabil = 0; return; }
      if (!player.classList.contains("buka") || !pv.getAttribute("src") || pv.ended) {
        lanjut = false;
        clearInterval(jaga);
        jaga = null;
        return;
      }
      if (pv.paused) {
        stabil = 0;
        mauMain = true;
        pPlay.hidden = true;
        pv.setAttribute("controls", "");
        pv.play().catch(() => {
          pv.muted = true;
          pv.play().catch(() => { pPlay.hidden = false; lanjut = false; });
        });
      } else if (++stabil >= 12) {
        lanjut = false;
        clearInterval(jaga);
        jaga = null;
      }
    }, 500);
  }

  function cek() {
    if (!mauMain || document.hidden || overlayJeda) return;
    if (!player.classList.contains("buka") || !pv.getAttribute("src") || pv.ended) {
      mauMain = false;
      lanjut = false;
      berhenti();
      return;
    }
    pPlay.hidden = true;
    pv.setAttribute("controls", "");
    if (pv.paused) {
      tenang = 0;
      pv.play().catch(() => {
        pv.muted = true;
        pv.play().catch(() => {});
      });
    } else {
      tenang++;
      if (tenang >= 8) { berhenti(); lanjut = false; }
    }
  }

  function mulai() {
    if (lanjut && performance.now() > lanjutSampai) lanjut = false;
    if (lanjut) mauMain = true;
    if (!mauMain) return;
    berhenti();
    let n = 0;
    tenang = 0;
    ulang = setInterval(() => {
      n++;
      if (n > 40) {
        berhenti();
        lanjut = false;
        if (mauMain && pv.paused) {
          pv.removeAttribute("controls");
          pPlay.hidden = false;
        }
        return;
      }
      cek();
    }, 250);
    cek();
  }

  function catatSembunyi() {
    waktuSembunyi = performance.now();
  }

  pv.addEventListener("play", () => { mauMain = true; });
  pv.addEventListener("pointerdown", () => { lanjut = false; });
  pv.addEventListener("ended", () => { mauMain = false; lanjut = false; overlayJeda = false; pPlay.classList.remove("jeda"); berhenti(); });
  pv.addEventListener("pause", () => {
    if (pv.ended || (lanjut && performance.now() <= lanjutSampai)) return;
    if (document.hidden || performance.now() - waktuSembunyi < 2000) return;
    mauMain = false;
  });

  pv.addEventListener("timeupdate", () => {
    if (!hitung || !mauMain || overlayJeda || document.hidden) return;
    if (!player.classList.contains("buka")) return;
    const t = pv.currentTime;
    const selisih = t - waktuTerakhir;
    waktuTerakhir = t;
    if (selisih > 0 && selisih < 2) detikTonton += selisih;
    if (detikTonton >= JEDA_OVERLAY_DETIK) {
      detikTonton = 0;
      overlayJeda = true;
      pPlay.classList.add("jeda");
      pPlay.hidden = false;
    }
  });

  new MutationObserver(() => {
    if (ulang && mauMain && !overlayJeda && !document.hidden && !pPlay.hidden) pPlay.hidden = true;
  }).observe(pPlay, { attributes: true, attributeFilter: ["hidden"] });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { catatSembunyi(); berhenti(); return; }
    if (lanjut) {
      mauMain = true;
      pv.play().catch(() => {
        pv.muted = true;
        pv.play().catch(() => {});
      });
    }
    mulai();
  });
  window.addEventListener("pagehide", catatSembunyi);
  window.addEventListener("focus", mulai);
  window.addEventListener("pageshow", mulai);
  document.getElementById("ptutup").addEventListener("click", () => {
    mauMain = false;
    lanjut = false;
    hitung = false;
    overlayJeda = false;
    pPlay.classList.remove("jeda");
    berhenti();
  });
})();
