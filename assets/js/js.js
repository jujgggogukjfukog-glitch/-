document.addEventListener("DOMContentLoaded", () => {
  let language = "ar";

  const languageToggle = document.querySelector("#languageToggle");
  const loginButton = document.querySelector("#loginButton");
  const loginModal = document.querySelector("#loginModal");
  const paymentModal = document.querySelector("#paymentModal");
  const loginForm = document.querySelector("#loginForm");
  const paymentForm = document.querySelector("#paymentForm");
  const loginMessage = document.querySelector("#loginMessage");
  const paymentMessage = document.querySelector("#paymentMessage");
  const selectedPlan = document.querySelector("#selectedPlan");

  function updateLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
      element.textContent = element.dataset[language];
    });

    document
      .querySelectorAll("[data-placeholder-ar][data-placeholder-en]")
      .forEach((input) => {
        input.placeholder =
          language === "ar"
            ? input.dataset.placeholderAr
            : input.dataset.placeholderEn;
      });

    languageToggle.textContent = language === "ar" ? "English" : "العربية";

    document.title =
      language === "ar" ? "منصة كورسات الويب" : "Web Courses Platform";
  }

  function openModal(modal) {
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal(modal) {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  }

  languageToggle.addEventListener("click", () => {
    language = language === "ar" ? "en" : "ar";
    updateLanguage();
  });

  loginButton.addEventListener("click", () => {
    loginMessage.textContent = "";
    openModal(loginModal);
  });

  document.querySelector("#closeLogin").addEventListener("click", () => {
    closeModal(loginModal);
  });

  document.querySelector("#closePayment").addEventListener("click", () => {
    closeModal(paymentModal);
    paymentMessage.textContent = "";
    paymentForm.reset();
  });

  loginModal.addEventListener("click", (event) => {
    if (event.target === loginModal) closeModal(loginModal);
  });

  paymentModal.addEventListener("click", (event) => {
    if (event.target === paymentModal) closeModal(paymentModal);
  });

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    loginMessage.textContent =
      language === "ar"
        ? "تم تسجيل الدخول تجريبيًا بنجاح ✅"
        : "Demo login successful ✅";

    loginForm.reset();
  });

  document.querySelectorAll(".pay-button").forEach((button) => {
    button.addEventListener("click", () => {
      const plan =
        language === "ar"
          ? button.dataset.planAr
          : button.dataset.planEn;

      selectedPlan.textContent =
        language === "ar"
          ? `الباقة المختارة: ${plan}`
          : `Selected plan: ${plan}`;

      paymentMessage.textContent = "";
      openModal(paymentModal);
    });
  });

  paymentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    paymentMessage.textContent =
      language === "ar"
        ? "تم الدفع تجريبيًا بنجاح ✅"
        : "Demo payment completed successfully ✅";

    paymentForm.reset();
  });

  const sideMenu = document.querySelector("#sideMenu");
  const menuOverlay = document.querySelector("#menuOverlay");

  function closeSideMenu() {
    sideMenu.classList.remove("open");
    menuOverlay.classList.remove("show");
  }

  document.querySelector("#menuButton").addEventListener("click", () => {
    sideMenu.classList.add("open");
    menuOverlay.classList.add("show");
  });

  document.querySelector("#closeMenu").addEventListener("click", closeSideMenu);
  menuOverlay.addEventListener("click", closeSideMenu);

  sideMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeSideMenu);
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal(loginModal);
      closeModal(paymentModal);
      closeSideMenu();
    }
  });

  document.querySelector("#copyright").textContent =
    `© ${new Date().getFullYear()} WebEdu`;
});