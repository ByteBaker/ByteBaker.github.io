const SITE_CONFIG = {
  showMdrt: false,
  mdrtText: "MDRT 2022 Qualifier",
  primaryPhone: "9839482361",
  secondaryPhone: "9452866090",
  email: "abhishek6449@gmail.com",
  whatsappPhone: "919839482361"
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const formatPhone = (phone) => `+91 ${phone}`;
const whatsappUrl = (text = "") => {
  const base = `https://wa.me/${SITE_CONFIG.whatsappPhone}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
};

function fillConfig() {
  $$("[data-phone-text]").forEach((el) => {
    el.textContent = formatPhone(SITE_CONFIG.primaryPhone);
  });
  $$("[data-phone-link]").forEach((el) => {
    el.href = `tel:+91${SITE_CONFIG.primaryPhone}`;
  });
  $$("[data-secondary-phone-text]").forEach((el) => {
    el.textContent = formatPhone(SITE_CONFIG.secondaryPhone);
  });
  $$("[data-secondary-phone-link]").forEach((el) => {
    el.href = `tel:+91${SITE_CONFIG.secondaryPhone}`;
  });
  $$("[data-email-text]").forEach((el) => {
    el.textContent = SITE_CONFIG.email;
  });
  $$("[data-email-link]").forEach((el) => {
    el.href = `mailto:${SITE_CONFIG.email}`;
  });
  $$("[data-whatsapp-text]").forEach((el) => {
    el.textContent = formatPhone(SITE_CONFIG.primaryPhone);
  });
  $$("[data-whatsapp-link]").forEach((el) => {
    el.href = whatsappUrl("Hello VIMS, I would like support with a service enquiry.");
    el.target = "_blank";
    el.rel = "noopener";
  });
  $$("[data-mailto-link]").forEach((el) => {
    el.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent("VIMS service enquiry")}`;
  });
  $$("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  const mdrtBadge = $("[data-mdrt-badge]");
  if (mdrtBadge && SITE_CONFIG.showMdrt) {
    mdrtBadge.hidden = false;
    mdrtBadge.textContent = SITE_CONFIG.mdrtText;
  }
}

function setupMobileNav() {
  const toggle = $("[data-nav-toggle]");
  const nav = $("[data-primary-nav]");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || !link.hash) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  });
}

function scrollToHash(hash) {
  const target = hash && $(hash);
  if (!target) return false;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  history.pushState(null, "", hash);
  return true;
}

function setupSmoothScrolling() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    if (!scrollToHash(href)) return;
    event.preventDefault();
  });
}

function setupHeaderState() {
  const header = $("[data-header]");
  if (!header) return;
  const update = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

function setupScrollSpy() {
  const trackedIds = ["home", "services", "about", "process", "documents", "faq", "contact"];
  const sections = trackedIds.map((id) => document.getElementById(id)).filter(Boolean);
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const setActive = (id) => {
    $$("[data-spy-link]").forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    },
    { rootMargin: "-120px 0px -55% 0px", threshold: [0.18, 0.35, 0.6] }
  );

  sections.forEach((section) => observer.observe(section));
  setActive("home");
}

function setupServiceButtons() {
  const select = $("#service");
  const name = $("#name");
  $$("[data-service]").forEach((button) => {
    button.addEventListener("click", () => {
      if (select) select.value = button.dataset.service || "";
      scrollToHash("#contact");
      window.setTimeout(() => {
        (name || $("#phone"))?.focus();
      }, 350);
    });
  });
}

function setupTabs() {
  const tabs = $("[data-tabs]");
  if (!tabs) return;
  const buttons = $$('[role="tab"]', tabs);
  const panels = $$('[role="tabpanel"]', tabs);

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.setAttribute("aria-selected", String(item === button)));
      panels.forEach((panel) => {
        panel.hidden = panel.id !== button.getAttribute("aria-controls");
      });
    });
  });
}

function setupAccordion() {
  $$("[data-accordion] article").forEach((item) => {
    const button = $("button", item);
    const panel = $("div", item);
    if (!button || !panel) return;
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });
  });
}

function setupContactForm() {
  const form = $("[data-contact-form]");
  const status = $("[data-form-status]");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.classList.remove("is-error");

    if (!form.reportValidity()) {
      status.textContent = "Please complete the required fields.";
      status.classList.add("is-error");
      return;
    }

    const data = new FormData(form);
    const message = [
      "Hello VIMS, I would like a callback.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Service: ${data.get("service")}`,
      `Message: ${data.get("message")}`
    ].join("\n");

    window.open(whatsappUrl(message), "_blank", "noopener");
    status.textContent = "Your message is ready in WhatsApp. You can also call directly.";
  });
}

fillConfig();
setupMobileNav();
setupSmoothScrolling();
setupHeaderState();
setupScrollSpy();
setupServiceButtons();
setupTabs();
setupAccordion();
setupContactForm();
