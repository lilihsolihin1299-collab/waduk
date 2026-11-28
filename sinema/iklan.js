const SMARTLINK_HALAMAN_AWAL = "https://uplcm.com/4/12287946";
const POPUNDER_PLAY_1 = "12287947";
const SMARTLINK_PLAY_2 = "https://uplcm.com/4/12287946";
const JEDA_OVERLAY_DETIK = 10;

(function () {
  const bukaAsli = window.bukaVideo;
  if (typeof bukaAsli !== "function") return;

  let popunderDimuat = false;
  let timerOverlay = null;
  let ketuk = 0;
  const sudahAwal = {};

  pv.pause = function () {};

  function bukaLink(url) {
    if (url && url.trim()) window.open(url.trim(), "_blank");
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

  function cadangan() {
    let terbuka = false;
    const tanda = () => { terbuka = true; };
    window.addEventListener("blur", tanda, { once: true });
    document.addEventListener("visibilitychange", tanda, { once: true });
    setTimeout(() => {
      window.removeEventListener("blur", tanda);
      document.removeEventListener("visibilitychange", tanda);
      if (!terbuka) bukaLink(SMARTLINK_PLAY_2);
    }, 500);
  }

  window.addEventListener("click", function (e) {
    if (!sedang || !e.target.closest || !e.target.closest(".p-play")) return;
    ketuk++;
    if (ketuk % 2 === 0) bukaLink(SMARTLINK_PLAY_2);
    else cadangan();
  }, true);

  window.bukaVideo = function (id) {
    clearTimeout(timerOverlay);
    ketuk = 0;
    pPlay.classList.remove("jeda");
    bukaAsli(id);
    if (!sudahAwal[id]) {
      sudahAwal[id] = true;
      bukaLink(SMARTLINK_HALAMAN_AWAL);
    }
    muatPopunder();
  };

  pPlay.addEventListener("click", function () {
    if (!sedang) return;
    clearTimeout(timerOverlay);
    pPlay.classList.remove("jeda");
    timerOverlay = setTimeout(function () {
      if (!player.classList.contains("buka") || pv.ended) return;
      pPlay.classList.add("jeda");
      pPlay.hidden = false;
    }, JEDA_OVERLAY_DETIK * 1000);
  
  });
})();
