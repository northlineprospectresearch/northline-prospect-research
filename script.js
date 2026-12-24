document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const data = new FormData(this);
  const emailTo = "northlineprospectresearch@gmail.com";
  const subject = encodeURIComponent("Northline research inquiry — " + (data.get("company") || data.get("name")));
  const body = encodeURIComponent(
    "Name: " + data.get("name") + "\n" +
    "Company: " + data.get("company") + "\n" +
    "Email: " + data.get("email") + "\n" +
    "Research type: " + data.get("type") + "\n\n" +
    "Research request:\n" + data.get("details")
  );
  window.location.href = "mailto:" + emailTo + "?subject=" + subject + "&body=" + body;
});
