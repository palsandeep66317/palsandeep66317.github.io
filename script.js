const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});
document.getElementById("year").textContent = new Date().getFullYear();
const copyBtn = document.getElementById("copy-email-btn");
const copyStatus = document.getElementById("copy-status");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const email = "palsandeep66317@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      if (copyStatus) copyStatus.textContent = "Copied: " + email;
    } catch {
      if (copyStatus) copyStatus.textContent = email;
    }
    setTimeout(() => {
      if (copyStatus) copyStatus.textContent = "";
    }, 3000);
  });
}
