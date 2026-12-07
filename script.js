// 1. Fitur Toggle Dark / Light Mode (Bootstrap 5.3 Theme)
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");
const htmlElement = document.documentElement;

themeToggle.addEventListener("click", () => {
  const currentTheme = htmlElement.getAttribute("data-bs-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";

  htmlElement.setAttribute("data-bs-theme", newTheme);

  if (newTheme === "dark") {
    themeIcon.className = "bi bi-sun-fill";
    themeText.textContent = "Light";
  } else {
    themeIcon.className = "bi bi-moon-stars-fill";
    themeText.textContent = "Dark";
  }
});

// 2. Fitur Filter Kategori Project
const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Ubah tampilan tombol aktif
    filterButtons.forEach((btn) => {
      btn.classList.remove("btn-primary", "active");
      btn.classList.add("btn-outline-primary");
    });
    button.classList.remove("btn-outline-primary");
    button.classList.add("btn-primary", "active");

    const filterValue = button.getAttribute("data-filter");

    // Tampilkan/sembunyikan kartu project sesuai kategori
    projectItems.forEach((item) => {
      const category = item.getAttribute("data-category");
      if (filterValue === "all" || filterValue === category) {
        item.classList.remove("d-none");
      } else {
        item.classList.add("d-none");
      }
    });
  });
});

// 3. Fitur Interaktif Form Kontak
const contactForm = document.getElementById("contactForm");
const formAlert = document.getElementById("formAlert");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();

  formAlert.textContent = `Terima kasih, ${name}! Pesan Anda telah berhasil dicatat.`;
  formAlert.classList.remove("d-none");
  contactForm.reset();

  setTimeout(() => {
    formAlert.classList.add("d-none");
  }, 4000);
});