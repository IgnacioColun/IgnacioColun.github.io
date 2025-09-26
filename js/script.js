document.addEventListener("DOMContentLoaded", function () {
  const barras = document.querySelectorAll(".progress-bar");

  function animarBarras() {
    barras.forEach(b => {
      const valor = b.getAttribute("data-valor");
      const top = b.getBoundingClientRect().top;
      if (top < window.innerHeight - 80) {
        b.style.width = valor + "%";
      }
    });
  }

  animarBarras();
  window.addEventListener("scroll", animarBarras);

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      const objetivo = document.querySelector(this.getAttribute("href"));
      if (objetivo) objetivo.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (window.ScrollReveal) {
    ScrollReveal().reveal('.proyecto', { distance: '40px', interval: 120, origin: 'bottom' });
  }
});
