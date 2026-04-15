document.addEventListener("DOMContentLoaded", () => {
  applySavedMode();

  setTimeout(() => {
    setupToggleButton();
    applySavedMode();
  }, 300);
});

function applySavedMode() {
  const isDark = localStorage.getItem("darkMode") === "enabled";
  const icon = document.querySelector(".mode i");

  if (isDark) {
    document.body.classList.add("dark");
    updateIcon(icon, true);
  }
}

function setupToggleButton() {
  const btn = document.querySelector(".mode");

  if (!btn) return;

  btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");

    const icon = document.querySelector(".mode i");
    updateIcon(icon, isDark);
  });
}

// change icon
function updateIcon(icon, isDark) {
  if (!icon) return;

  if (isDark) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
}
