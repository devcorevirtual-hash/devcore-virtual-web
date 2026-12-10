/* ===================================================
   DEVCORE VIRTUAL — CONFIGURACIÓN Y LÓGICA
   Para actualizar textos o agregar servicios/productos,
   edita solo el objeto CONFIG. No toques el HTML.
   =================================================== */

const CONFIG = {

  /* ── HERO ─────────────────────────────────────── */
  hero: {
    tag:       "🇨🇴 Hecho en Colombia para Colombia",
    title:     "Software a medida para tu negocio",
    subtitle:  "Automatizamos panaderías, ferreterías, tiendas y más. Soluciones simples, económicas y listas para usar.",
    cta:       "Hablemos de tu proyecto",
    secondary: "Ver servicios",
    code: [
      { type: "cmt",  text: "// Tu negocio, digitalizado 🚀" },
      { type: "kw",   text: "const " },
      { type: "var",  text: "miNegocio" },
      { type: "plain",text: " = {" },
      { type: "str",  text: '\n  nombre:    "Panadería La Esperanza",' },
      { type: "str",  text: '\n  sistema:   "DevCore Virtual",' },
      { type: "fn",   text: '\n  ventas:    ' },
      { type: "num",  text: "1247" },
      { type: "plain",text: "," },
      { type: "fn",   text: '\n  stock:     ' },
      { type: "plain",text: "auto," },
      { type: "plain",text: "\n};\n" },
      { type: "fn",   text: "miNegocio" },
      { type: "plain",text: "." },
      { type: "fn",   text: "crecer" },
      { type: "plain",text: "(); " },
      { type: "cmt",  text: "// ✅ Listo" },
    ],
  },

  /* ── SERVICIOS ────────────────────────────────── */
  services: {
    tag:      "Lo que hacemos",
    title:    "Servicios de desarrollo",
    subtitle: "Creamos el software que tu negocio necesita, sin complicaciones y con soporte local.",
    items: [
      {
        icon:  "🛒",
        title: "Punto de venta (POS)",
        desc:  "Sistema de ventas e inventario adaptado a tu tipo de negocio. Fácil de usar desde cualquier dispositivo.",
      },
      {
        icon:  "📦",
        title: "Control de inventario",
        desc:  "Lleva el stock en tiempo real, alertas de bajo inventario y reportes de movimientos.",
      },
      {
        icon:  "📊",
        title: "Reportes y estadísticas",
        desc:  "Dashboards con tus ventas diarias, productos más vendidos y ganancias mensuales.",
      },
      {
        icon:  "🌐",
        title: "Página web y catálogo",
        desc:  "Presencia digital profesional con catálogo de productos y botón de WhatsApp.",
      },
      {
        icon:  "🤖",
        title: "Automatización de tareas",
        desc:  "Facturas automáticas, recordatorios de pedidos y flujos de trabajo sin intervención manual.",
      },
      {
        icon:  "☁️",
        title: "Soporte y mantenimiento",
        desc:  "Actualizaciones, copias de seguridad en la nube y atención personalizada por WhatsApp.",
      },
    ],
  },

  /* ── PRODUCTOS ────────────────────────────────── */
  products: {
    tag:        "Próximamente",
    title:      "Nuestros productos",
    subtitle:   "Estamos construyendo soluciones listas para instalar. Sé de los primeros en probarlas.",
    comingSoon: "Productos en desarrollo. Déjanos tu correo y te avisamos cuando estén disponibles.",
    items: [],   // Agrega aquí los productos cuando estén listos:
    // {
    //   icon: "🏪",
    //   title: "DevCore POS Lite",
    //   desc: "Punto de venta ligero para tiendas pequeñas.",
    //   badge: "Beta",
    //   link: "#",
    // },
  },

  /* ── ¿POR QUÉ NOSOTROS? ──────────────────────── */
  why: {
    tag:      "Nuestras ventajas",
    title:    "¿Por qué elegir DevCore Virtual?",
    subtitle: "No somos una empresa genérica. Entendemos cómo funciona tu tipo de negocio.",
    items: [
      {
        icon:  "🤝",
        title: "Trato directo y cercano",
        desc:  "Hablas siempre con el equipo que desarrolla tu software, sin intermediarios.",
      },
      {
        icon:  "💰",
        title: "Precios para pequeños negocios",
        desc:  "Sin costos ocultos ni contratos largos. Pagás lo que usás.",
      },
      {
        icon:  "⚡",
        title: "Entregas rápidas",
        desc:  "Versiones funcionales en semanas, no meses. Iteras con nosotros.",
      },
      {
        icon:  "🇨🇴",
        title: "Contexto colombiano",
        desc:  "DIAN, factura electrónica, pesos colombianos. Todo pensado para aquí.",
      },
      {
        icon:  "📱",
        title: "Funciona en cualquier dispositivo",
        desc:  "Desde el celular del vendedor hasta la PC de la caja registradora.",
      },
      {
        icon:  "🔒",
        title: "Tus datos, seguros",
        desc:  "Copias automáticas en la nube. Si se va la luz, no pierdes nada.",
      },
    ],
  },

  /* ── CONTACTO ─────────────────────────────────── */
  contact: {
    tag:        "Escríbenos",
    title:      "Hablemos de tu proyecto",
    text:       "Cuéntanos qué tipo de negocio tienes y qué problema quieres resolver. Te respondemos en menos de 24 horas.",
    whatsapp:   "https://wa.me/573001234567?text=Hola%20DevCore%20Virtual%2C%20quiero%20información",
    email:      "mailto:contacto@devcorevirtual.com",
    formspree:  "https://formspree.io/f/YOUR_FORM_ID", // ← Reemplaza con tu ID de Formspree
    submitText: "Enviar mensaje",
  },

  /* ── FOOTER ───────────────────────────────────── */
  footer: {
    copy: "© 2025 DevCore Virtual. Todos los derechos reservados.",
    socials: [
      { icon: "📘", label: "Facebook",  href: "#" },
      { icon: "📸", label: "Instagram", href: "#" },
      { icon: "💼", label: "LinkedIn",  href: "#" },
    ],
  },
};

/* ===================================================
   RENDER — Inyecta CONFIG en el DOM
   =================================================== */

function render() {
  const { hero, services, products, why, contact, footer } = CONFIG;

  /* ── Hero ── */
  setText("heroTag",       hero.tag);
  setHTML("heroTitle",     hero.title.replace(/(negocio)/i, '<span class="accent">$1</span>'));
  setText("heroSubtitle",  hero.subtitle);
  setText("heroCta",       hero.cta);
  setText("heroSecondary", hero.secondary);
  renderCode("heroCode", hero.code);

  /* ── Services ── */
  setText("servicesSectionTag",      services.tag);
  setText("servicesSectionTitle",    services.title);
  setText("servicesSectionSubtitle", services.subtitle);
  renderCards("servicesGrid", services.items, "card");

  /* ── Products ── */
  setText("productsSectionTag",      products.tag);
  setText("productsSectionTitle",    products.title);
  setText("productsSectionSubtitle", products.subtitle);
  setText("productsComingSoon",      products.comingSoon);
  const productsGrid = document.getElementById("productsGrid");
  const productsPlaceholder = document.getElementById("productsPlaceholder");
  if (products.items.length > 0) {
    productsPlaceholder.style.display = "none";
    renderCards("productsGrid", products.items, "card");
  } else {
    productsGrid.style.display = "none";
  }

  /* ── Why ── */
  setText("whySectionTag",      why.tag);
  setText("whySectionTitle",    why.title);
  setText("whySectionSubtitle", why.subtitle);
  renderWhyCards("whyGrid", why.items);

  /* ── Contact ── */
  setText("contactSectionTag",   contact.tag);
  setText("contactSectionTitle", contact.title);
  setText("contactText",         contact.text);
  setText("contactSubmit",       contact.submitText);
  renderContactQuick("contactQuick", contact);

  /* ── Footer ── */
  setText("footerCopy", footer.copy);
  renderSocials("footerSocials", footer.socials);
}

/* ── Helpers ── */

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function setHTML(id, value) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = value;
}

function renderCode(id, tokens) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = tokens.map(t => {
    const esc = escapeHTML(t.text);
    return t.type === "plain" ? esc : `<span class="${t.type}">${esc}</span>`;
  }).join("");
}

function escapeHTML(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderCards(containerId, items, className) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  grid.innerHTML = items.map(item => `
    <article class="${className}" data-reveal>
      <div class="card__icon">${item.icon}</div>
      <h3 class="card__title">${escapeHTML(item.title)}</h3>
      <p class="card__desc">${escapeHTML(item.desc)}</p>
    </article>
  `).join("");
}

function renderWhyCards(containerId, items) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  grid.innerHTML = items.map(item => `
    <article class="why-card" data-reveal>
      <div class="why-card__icon" aria-hidden="true">${item.icon}</div>
      <div>
        <h3 class="why-card__title">${escapeHTML(item.title)}</h3>
        <p class="why-card__desc">${escapeHTML(item.desc)}</p>
      </div>
    </article>
  `).join("");
}

function renderContactQuick(containerId, { whatsapp, email }) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `
    <a href="${escapeHTML(whatsapp)}" target="_blank" rel="noopener noreferrer" class="contact-btn contact-btn--wa">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      WhatsApp
    </a>
    <a href="${escapeHTML(email)}" class="contact-btn contact-btn--mail">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect width="20" height="16" x="2" y="4" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
      Enviar correo
    </a>
  `;
}

function renderSocials(containerId, socials) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = socials.map(s => `
    <a href="${escapeHTML(s.href)}" class="footer__social-link" aria-label="${escapeHTML(s.label)}" target="_blank" rel="noopener noreferrer">
      ${s.icon}
    </a>
  `).join("");
}

/* ===================================================
   COMPORTAMIENTOS UI
   =================================================== */

/* Header: sombra al scroll */
function initScrollHeader() {
  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* Menú hamburguesa */
function initMobileMenu() {
  const btn  = document.getElementById("hamburger");
  const nav  = document.querySelector(".nav");
  const links = nav.querySelectorAll(".nav__link");

  function toggle() {
    const open = nav.classList.toggle("open");
    btn.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  btn.addEventListener("click", toggle);
  links.forEach(l => l.addEventListener("click", () => {
    nav.classList.remove("open");
    btn.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }));
}

/* Reveal on scroll */
function initReveal() {
  const els = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("visible"));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("visible"), i * 80);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

/* Formulario con Formspree */
function initContactForm() {
  const form   = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    btn.textContent = "Enviando…";
    status.className = "form-status";
    status.textContent = "";

    try {
      const res = await fetch(CONFIG.contact.formspree, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        status.textContent = "✅ Mensaje enviado. Te respondemos pronto.";
        status.className = "form-status success";
        form.reset();
      } else {
        const data = await res.json();
        const msg = data?.errors?.map(err => err.message).join(", ") || "Error al enviar.";
        status.textContent = "❌ " + msg;
        status.className = "form-status error";
      }
    } catch {
      status.textContent = "❌ Sin conexión. Intenta por WhatsApp.";
      status.className = "form-status error";
    } finally {
      btn.disabled = false;
      btn.textContent = CONFIG.contact.submitText;
    }
  });
}

/* ===================================================
   INIT
   =================================================== */
document.addEventListener("DOMContentLoaded", () => {
  render();
  initScrollHeader();
  initMobileMenu();
  initReveal();
  initContactForm();
});
