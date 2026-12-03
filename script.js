(() => {
  const languageButtons = document.querySelectorAll(".lang");
  const translatable = document.querySelectorAll("[data-kk][data-ru]");

  function setLanguage(language) {
    const selected = language === "ru" ? "ru" : "kk";
    document.documentElement.lang = selected;
    translatable.forEach((element) => {
      element.innerHTML = element.dataset[selected];
    });
    languageButtons.forEach((button) => {
      const active = button.dataset.language === selected;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    try { localStorage.setItem("metu-language", selected); } catch (error) {}
  }

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });

  const menuButton = document.getElementById("menuButton");
  const navigation = document.getElementById("navigation");
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  const form = document.getElementById("contactForm");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const language = document.documentElement.lang;
    document.getElementById("formStatus").textContent =
      language === "ru"
        ? "Спасибо! Это демонстрационная форма — сообщение не отправлено."
        : "Рақмет! Бұл демо-форма — хабарлама жіберілген жоқ.";
    form.reset();
  });

  let savedLanguage = "kk";
  try { savedLanguage = localStorage.getItem("metu-language") || "kk"; } catch (error) {}
  setLanguage(savedLanguage);
})();