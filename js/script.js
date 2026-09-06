/* =========================================================
   LEGENDS ACADEMY — Site Configuration
   Edit the values below to update contact details, WhatsApp,
   the enquiry form endpoint, and social links across the
   entire site. Leave a field blank to hide it automatically.
   ========================================================= */
const ACADEMY_CONFIG = {
  name: "LEGENDS ACADEMY",
  tagline: "Learn. Grow. Achieve.",

  // Phone shown on the site, e.g. "+91 90000 00000". Leave blank to hide.
  phone: "0370 7893891",

  // WhatsApp number in international format WITHOUT symbols, e.g. "919000000000".
  // Leave blank to hide the WhatsApp button entirely.
  whatsapp: "",

  // Contact email, e.g. "info@legendsacademy.com". Leave blank to hide.
  email: "abdullahcs093@gmail.com",

  // Full academy address. Leave blank to hide.
  address: "Allied School Taseer Campus Kopra Sialkot Wazirabad Road",

  // Opening hours text, e.g. "Mon–Sat, 9:00 AM – 7:00 PM". Leave blank to hide.
  hours: "2:15 PM - 5:00 PM",

  // Optional third-party form endpoint (e.g. a Formspree URL). Because this
  // is a static site with no backend, leave this blank to fall back to a
  // pre-filled "mailto:" link using the email above.
  formEndpoint: "",

  // Social profile URLs. Leave blank to hide an icon.
  social: {
    instagram: "",
    facebook: "",
    youtube: ""
  }
};

/* ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  initHeaderScroll();
  initMobileMenu();
  initRevealAnimations();
  initContactForm();
  initWhatsappFab();
  document.querySelectorAll("[data-current-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });
});

/* ---------- Apply configuration to the DOM ---------- */
function applyConfig() {
  const c = ACADEMY_CONFIG;

  setTextOrHide("[data-config='phone']", c.phone);
  setTextOrHide("[data-config='email']", c.email);
  setTextOrHide("[data-config='address']", c.address);
  setTextOrHide("[data-config='hours']", c.hours);

  document.querySelectorAll("[data-config-href='tel']").forEach(el => {
    if (c.phone) { el.href = `tel:${c.phone.replace(/\s+/g, "")}`; }
    else { el.closest(".contact-item, .footer-col li")?.style.setProperty("display", "none"); }
  });

  document.querySelectorAll("[data-config-href='mailto']").forEach(el => {
    if (c.email) { el.href = `mailto:${c.email}`; }
    else { el.closest(".contact-item, .footer-col li")?.style.setProperty("display", "none"); }
  });

  // Hide the whole "Social" footer column if no profiles are configured
  const hasSocial = Object.values(c.social).some(Boolean);
  document.querySelectorAll(".social-links").forEach(list => {
    if (!hasSocial) { list.style.display = "none"; return; }
    list.querySelectorAll("a[data-social]").forEach(a => {
      const url = c.social[a.dataset.social];
      if (url) { a.href = url; }
      else { a.style.display = "none"; }
    });
  });
}

function setTextOrHide(selector, value) {
  document.querySelectorAll(selector).forEach(el => {
    if (value) {
      el.textContent = value;
    } else {
      el.textContent = "Add your " + el.dataset.config;
      el.classList.add("is-placeholder");
    }
  });
}

/* ---------- Sticky header shrink + shadow ---------- */
function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Mobile hamburger menu ---------- */
function initMobileMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".mobile-menu");
  const backdrop = document.querySelector(".mobile-backdrop");
  if (!toggle || !menu || !backdrop) return;

  const closeMenu = () => {
    menu.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };
  const openMenu = () => {
    menu.classList.add("is-open");
    backdrop.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.contains("is-open");
    isOpen ? closeMenu() : openMenu();
  });
  backdrop.addEventListener("click", closeMenu);
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
}

/* ---------- Reveal-on-scroll ---------- */
function initRevealAnimations() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(el => observer.observe(el));
}

/* ---------- Contact form (static-site friendly) ---------- */
function initContactForm() {
  const form = document.querySelector("#enquiry-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    const { formEndpoint, email } = ACADEMY_CONFIG;

    // If a real form endpoint (e.g. Formspree) is configured, let the
    // form submit there natively — no need to intercept it.
    if (formEndpoint) {
      form.action = formEndpoint;
      return;
    }

    // Otherwise fall back to a pre-filled mailto link, since a static
    // GitHub Pages site has no backend to receive submissions.
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get("name") || "";
    const phone = data.get("phone") || "";
    const className = data.get("class") || "";
    const message = data.get("message") || "";

    if (!email) {
      form.querySelector(".form-status").textContent =
        "Enquiry form is not yet configured. Please add a contact email in js/script.js.";
      return;
    }

    const subject = encodeURIComponent(`Enquiry from ${name} — LEGENDS ACADEMY website`);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nClass: ${className}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  });
}

/* ---------- WhatsApp floating button ---------- */
function initWhatsappFab() {
  const fab = document.querySelector(".whatsapp-fab");
  if (!fab) return;
  const number = ACADEMY_CONFIG.whatsapp.replace(/\D/g, "");
  if (!number) {
    fab.style.display = "none";
    return;
  }
  const message = encodeURIComponent(
    "Hello LEGENDS ACADEMY, I would like to know more about the classes."
  );
  fab.href = `https://wa.me/${number}?text=${message}`;
}
