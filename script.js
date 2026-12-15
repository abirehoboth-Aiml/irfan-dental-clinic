
/* Shared clinic details — sample values */
const clinic = {
  name: "Irfan Dental Clinic",
  phone: "+91 98765 43210",
  telephone: "+919876543210",
  email: "care@irfandental.in",
  address: "12, Gandhi Road, Anna Nagar, Chennai 600040",
  weekdayHours: "Mon – Sat: 9:30 AM – 8:30 PM",
  sundayHours: "Sunday: 10:00 AM – 1:00 PM"
};

/* Tooth logo */
const toothLogo = `
  <svg class="tooth-mark" viewBox="0 0 64 64"
       aria-hidden="true" focusable="false">
    <rect width="64" height="64" rx="14" fill="#087f83"></rect>
    <path
      d="M20 16c-6 0-9 5-8 11 1 5 3 8 4 14
         1 5 2 9 5 9s3-6 5-11c1-3 2-4 6-4
         s5 1 6 4c2 5 2 11 5 11s4-4 5-9
         c1-6 3-9 4-14 1-6-2-11-8-11
         -4 0-6 2-12 2s-8-2-12-2z"
      fill="#ffffff">
    </path>
  </svg>
`;

const navigation = [
  { file: "index.html", label: "Home" },
  { file: "service.html", label: "Services" },
  { file: "about.html", label: "About" },
  { file: "contact.html", label: "Contact" }
];

const currentPage =
  window.location.pathname.split("/").pop() || "index.html";

/* Header */
const header = document.getElementById("site-header");

if (header) {
  const links = navigation.map(function (item) {
    const active =
      item.file === currentPage ? ' aria-current="page"' : "";

    return `
      <a href="${item.file}"${active}>${item.label}</a>
    `;
  }).join("");

  header.innerHTML = `
    <div class="container header-inner">
      <a class="logo" href="index.html">
        ${toothLogo}
        <span>${clinic.name}</span>
      </a>

      <button
        class="menu-button"
        type="button"
        aria-controls="main-navigation"
        aria-expanded="false"
      >
        Menu
      </button>

      <nav id="main-navigation" class="site-nav"
           aria-label="Main navigation">
        ${links}
        <a class="button" href="contact.html">Book Appointment</a>
      </nav>
    </div>
  `;

  const menuButton = header.querySelector(".menu-button");
  const menu = header.querySelector(".site-nav");

  function closeMenu() {
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "Menu";
  }

  menuButton.addEventListener("click", function () {
    const isOpen = menu.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "Close" : "Menu";
  });

  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });

  header.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      closeMenu();
      menuButton.focus();
    }
  });
}

/* Footer */
const footer = document.getElementById("site-footer");

if (footer) {
  footer.innerHTML = `
    <div class="container footer-grid">
      <div>
        <a class="logo" href="index.html">
          ${toothLogo}
          <span>${clinic.name}</span>
        </a>
        <p>Gentle, modern dental care for the whole family.</p>
      </div>

      <div>
        <h3>Visit us</h3>
        <address>${clinic.address}</address>
        <p>
          <a href="tel:${clinic.telephone}">${clinic.phone}</a>
          <br>
          <a href="mailto:${clinic.email}">${clinic.email}</a>
        </p>
      </div>

      <div>
        <h3>Opening hours</h3>
        <p>${clinic.weekdayHours}</p>
        <p>${clinic.sundayHours}</p>
        <p>Sample clinic information.</p>
      </div>
    </div>

    <div class="copyright">
      © ${new Date().getFullYear()} ${clinic.name}.
      All rights reserved.
    </div>
  `;
}

const whatsappButton = document.createElement("a");
whatsappButton.className = "whatsapp-float";
whatsappButton.href =
  `https://wa.me/${clinic.telephone.replace(/\D/g, "")}` +
  `?text=${encodeURIComponent("Hi, I would like to enquire about an appointment.")}`;
whatsappButton.target = "_blank";
whatsappButton.rel = "noopener noreferrer";
whatsappButton.setAttribute("aria-label", "Chat with us on WhatsApp");
whatsappButton.innerHTML = `
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20l1-4.7a8.5 8.5 0 1 1 16.5-3.6z"></path>
    <path d="M8.2 7.5c.3-.6.7-.6 1.1-.6h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .6.4.7 1.1 1.4 1.8 1.8.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.5 0 .5-.2 1.2-.7 1.6-.5.4-1.1.6-1.8.5-1.1-.2-2.5-.8-3.8-2-1.1-1-2-2.4-2.2-3.5-.1-.8.1-1.4.5-1.8z"></path>
  </svg>
  <span>WhatsApp us</span>
`;
document.body.append(whatsappButton);
