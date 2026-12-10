const MY_WEBSITE = "https://uplcm.com/4/12287933";
document.querySelectorAll(".smartlink").forEach(element => {
  element.addEventListener("click", function (e) {
    e.preventDefault();
    const url = this.dataset.smartlink;

    if (!url || url.includes("YOUR-SMARTLINK")) {
      alert("Smartlink belum diisi.");
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
    if (this.classList.contains("channel")) {
      setTimeout(() => {
        window.location.href = MY_WEBSITE;
      }, 300);
    }
  });
});
