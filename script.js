const toggleBtn = document.getElementById("themeToggle");
const rootElement = document.documentElement;

// Load saved theme on refresh
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  rootElement.setAttribute("data-theme", savedTheme);
  updateButtonText(savedTheme);
}

// Toggle theme
toggleBtn.addEventListener("click", () => {
  const currentTheme = rootElement.getAttribute("data-theme");

  const newTheme = currentTheme === "dark" ? "light" : "dark";
  rootElement.setAttribute("data-theme", newTheme);

  localStorage.setItem("theme", newTheme);
  updateButtonText(newTheme);
});

function updateButtonText(theme) {
  toggleBtn.textContent =
    theme === "dark" ? " Light Mode" : " Dark Mode";
}
