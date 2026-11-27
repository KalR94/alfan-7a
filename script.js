const toggle = document.getElementById("toggle");
const nav = document.getElementById("nav");
 
toggle.addEventListener("click", function() {
  nav.classList.toggle("open");
  toggle.textContent = nav.classList.contains("open")
    ? "✕"
    : "☰";
});
 
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.textContent = "☰";
  });
});
 
document.getElementById("promo").addEventListener("click", function() {
  document.getElementById("message").textContent =
    "Promo hari ini: Diskon 15% untuk pembelian 2 gelas Kopi Susu Gula Aren sebelum pukul 11.00 WIB!";
});
 
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});
 
document.querySelectorAll(".card, .about, .promo").forEach(el => {
  observer.observe(el);
});
