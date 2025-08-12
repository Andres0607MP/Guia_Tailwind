document.getElementById("menu-btn").addEventListener("click", () => {
  document.getElementById("menu-mobile").classList.toggle("hidden");
});

const darkToggle = document.getElementById("dark-toggle");
darkToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
});
