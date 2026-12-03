async function loadComponent(id, file) {
  const element = document.getElementById(id);

  if (!element || element.dataset.loaded === "true") return;

  try {
    const response = await fetch(file);

    if (!response.ok) {
      throw new Error(`Failed to load ${file}`);
    }

    element.innerHTML = await response.text();
    element.dataset.loaded = "true";
  } catch (error) {
    console.error(error);
  }
}

async function initializePage() {
  await Promise.all([
    loadComponent("header", "header.html"),
    loadComponent("home", "Home.html"),

    loadComponent("footer", "footer.html"),
  ]);

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");

    menuToggle.textContent = isOpen ? "×" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

initializePage();
