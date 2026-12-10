const MY_WEBSITE = "https://uplcm.com/4/12287933";
document.querySelectorAll(".smartlink").forEach(element => {
  element.addEventListener("click", function (e) {
    e.preventDefault();
    const url = this.dataset.smartlink;

    if (!url || url.includes("YOUR-SMARTLINK")) {
      alert("Smartlink belum diisi.");
      return;
    }
    if (this.classList.contains("channel")) {
      window.open(MY_WEBSITE, "_blank", "noopener,noreferrer");
      window.location.href = url;
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  });
});
