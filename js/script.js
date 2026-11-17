/* =========================================================
   IDC — Interactions, product catalogue and form validation
   ========================================================= */
const products = [
  {name:"Casques de protection",category:"epi",label:"PROTECTION INDIVIDUELLE",description:"Protection de la tête pour les environnements de travail.",image:"https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=700&q=80"},
  {name:"Gants de protection",category:"epi",label:"PROTECTION INDIVIDUELLE",description:"Des solutions de protection adaptées aux tâches professionnelles.",image:"https://images.unsplash.com/photo-1584744982491-665216d95f8b?auto=format&fit=crop&w=700&q=80"},
  {name:"Chaussures de sécurité",category:"epi",label:"PROTECTION INDIVIDUELLE",description:"Équipements de protection pour les environnements exigeants.",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"},
  {name:"Lunettes de protection",category:"epi",label:"PROTECTION INDIVIDUELLE",description:"Protection oculaire pour les opérations professionnelles.",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80"},
  {name:"Extincteurs",category:"incendie",label:"PROTECTION INCENDIE",description:"Équipements de première intervention contre les départs de feu.",image: "./images/extincteur.jpg"},
  {name:"Robinets d'incendie armés",category:"incendie",label:"PROTECTION INCENDIE",description:"Solutions fixes de lutte contre l'incendie pour les bâtiments.",image:"https://images.unsplash.com/photo-1604187351574-c75ca79f5807?auto=format&fit=crop&w=700&q=80"},
  {name:"Panneaux de signalisation",category:"signalisation",label:"SIGNALISATION",description:"Pictogrammes et panneaux pour informer et prévenir les risques.",image:"https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=700&q=80"},
  {name:"Cadenas de consignation",category:"industrie",label:"CONSIGNATION",description:"Dispositifs de verrouillage pour sécuriser les interventions.",image:"https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=700&q=80"},
  {name:"Hygiène professionnelle",category:"industrie",label:"HYGIÈNE & ENTRETIEN",description:"Produits et équipements pour l'entretien des espaces de travail.",image:"https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=700&q=80"},
  {name:"Outillage industriel",category:"industrie",label:"FOURNITURES INDUSTRIELLES",description:"Outillage et accessoires destinés aux opérations techniques.",image:"https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=700&q=80"},
  {name:"Vêtements de travail",category:"epi",label:"PROTECTION INDIVIDUELLE",description:"Tenues professionnelles pour les activités sur site.",image:"https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=80"},
  {name:"Protection respiratoire",category:"epi",label:"PROTECTION INDIVIDUELLE",description:"Masques et protections respiratoires selon les besoins.",image:"https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&w=700&q=80"}
];

const productGrid = document.querySelector("#product-grid");
function renderProducts(filter="all") {
  const visible = products.filter(product => filter === "all" || product.category === filter);
  productGrid.innerHTML = visible.map((product, index) => `
    <article class="product-card" style="animation-delay:${index * 45}ms">
      <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"><span class="product-tag">${product.label}</span></div>
      <div class="product-info"><small>${product.category === "epi" ? "Équipements de protection" : product.category === "incendie" ? "Protection incendie" : product.category === "signalisation" ? "Signalisation" : "Industrie & entretien"}</small>
      <h3>${product.name}</h3><p>${product.description}</p>
      <a class="product-quote" href="#devis" data-product="${product.name}">Demander un devis <i data-lucide="arrow-up-right"></i></a></div>
    </article>`).join("");
  if (window.lucide) window.lucide.createIcons();
}
renderProducts();

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-btn.active")?.classList.remove("active");
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

// Product request links prefill the category and subject fields.
productGrid.addEventListener("click", event => {
  const link = event.target.closest("[data-product]");
  if (!link) return;
  const subject = document.querySelector('[name="subject"]');
  const category = document.querySelector('[name="category"]');
  if (subject) subject.value = `Demande de devis — ${link.dataset.product}`;
  if (category) category.value = link.dataset.product.includes("Extincteur") || link.dataset.product.includes("incendie") ? "Extincteurs & RIA" : "";
});

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.innerHTML = `<i data-lucide="${isOpen ? "x" : "menu"}"></i>`;
  if (window.lucide) window.lucide.createIcons();
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.innerHTML = '<i data-lucide="menu"></i>';
  if (window.lucide) window.lucide.createIcons();
}));

// Sticky header, back-to-top and active navigation
const header = document.querySelector(".site-header");
const backTop = document.querySelector(".back-top");
function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 20);
  backTop.classList.toggle("visible", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll, {passive:true});
onScroll();
backTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, {rootMargin:"-35% 0px -55% 0px"});
sections.forEach(section => sectionObserver.observe(section));

// Scroll reveal
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold:0.12});
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Front-end form validation. Connect a backend/email service before claiming delivery.
const form = document.querySelector("#quote-form");
const feedback = document.querySelector(".form-feedback");
form.addEventListener("submit", event => {
  event.preventDefault();
  feedback.textContent = "";
  feedback.className = "form-feedback";
  const data = new FormData(form);
  const required = ["name","email","phone","subject","message"];
  const missing = required.filter(key => !String(data.get(key) || "").trim());
  if (missing.length) {
    feedback.textContent = "Veuillez compléter tous les champs obligatoires (*).";
    feedback.classList.add("error");
    form.querySelector(`[name="${missing[0]}"]`)?.focus();
    return;
  }
  const email = String(data.get("email")).trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    feedback.textContent = "Veuillez saisir une adresse e-mail valide.";
    feedback.classList.add("error");
    form.querySelector('[name="email"]').focus();
    return;
  }
  const phone = String(data.get("phone")).trim();
  if (!/^[+()\d\s.-]{8,20}$/.test(phone)) {
    feedback.textContent = "Veuillez saisir un numéro de téléphone valide.";
    feedback.classList.add("error");
    form.querySelector('[name="phone"]').focus();
    return;
  }
  feedback.textContent = "Formulaire validé. Pour envoyer réellement cette demande, connectez le formulaire à une adresse e-mail ou à un backend.";
  feedback.classList.add("success");
  // Integration point: send `Object.fromEntries(data.entries())` to your API/service here.
});

document.querySelector("#year").textContent = new Date().getFullYear();
if (window.lucide) window.lucide.createIcons();
