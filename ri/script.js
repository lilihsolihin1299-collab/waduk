document.querySelectorAll(".smartlink").forEach(element => {
  element.addEventListener("click", function(e) {
    e.preventDefault();
    const url = this.dataset.smartlink;
    if (!url || url.includes("https://uplcm.com/4/12287933")) {
      alert("Smartlink belum diisi.");
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  });
});
