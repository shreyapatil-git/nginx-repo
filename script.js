const toggleBtn = document.getElementById("themeToggle");
const counterBtn = document.getElementById("counterBtn");
const countDisplay = document.getElementById("count");

let count = 0;

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

counterBtn.addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
});
