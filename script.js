// Scroll ke bagian tertentu
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Tangani pengiriman form kontak
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const response = document.getElementById("formResponse");

  if (name && email && message) {
    response.textContent = `Terima kasih, ${name}! Pesanmu sudah terkirim.`;
    response.style.color = "green";
    this.reset();
  } else {
    response.textContent = "Silakan isi semua kolom!";
    response.style.color = "red";
  }
});