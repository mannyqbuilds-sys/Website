// ============================================
// MannyQ Builds — Main JavaScript
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  // ---- Inject contact data into the page ----
  injectContactData();

  // ---- Navbar scroll effect ----
  initNavbar();

  // ---- Mobile menu ----
  initMobileMenu();

  // ---- Scroll reveal ----
  initScrollReveal();

  // ---- Portfolio grid ----
  renderPortfolio();

  // ---- Contact form ----
  initContactForm();

  // ---- Stat counter animation ----
  initStatCounters();
});

// ==============================================
// CONTACT DATA INJECTION
// ==============================================
function injectContactData() {
  if (typeof CONTACT === "undefined") return;

  // Footer copyright
  const footerCopy = document.getElementById("footer-copy");
  if (footerCopy) footerCopy.textContent = CONTACT.footerNote;

  // Footer socials
  const footerSocials = document.getElementById("footer-socials");
  if (footerSocials && CONTACT.social) {
    const socialIcons = {
      instagram: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
      twitter: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16h-4.267z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>`,
      linkedin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
      github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
    };

    footerSocials.innerHTML = "";
    for (const [platform, url] of Object.entries(CONTACT.social)) {
      if (url && socialIcons[platform]) {
        const a = document.createElement("a");
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.setAttribute("aria-label", platform.charAt(0).toUpperCase() + platform.slice(1));
        a.innerHTML = socialIcons[platform];
        footerSocials.appendChild(a);
      }
    }
  }
}

// ==============================================
// NAVBAR
// ==============================================
function initNavbar() {
  const navbar = document.getElementById("navbar");
  let ticking = false;

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  });
}

// ==============================================
// MOBILE MENU
// ==============================================
function initMobileMenu() {
  const hamburger = document.getElementById("hamburger-btn");
  const mobileNav = document.getElementById("mobile-nav");
  const closeBtn = document.getElementById("mobile-nav-close");

  const open = () => {
    mobileNav.classList.add("active");
    hamburger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    mobileNav.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  hamburger.addEventListener("click", open);
  closeBtn.addEventListener("click", close);

  // Close on link click
  mobileNav.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", close);
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileNav.classList.contains("active")) close();
  });
}

// ==============================================
// SCROLL REVEAL
// ==============================================
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
}

// ==============================================
// PORTFOLIO
// ==============================================
function renderPortfolio() {
  const grid = document.getElementById("portfolio-grid");
  if (!grid) return;

  const projects = [
    {
      title: "Sakura Bites",
      tag: "Restaurant",
      desc: "Online ordering platform with 40% increase in takeout revenue.",
      color: "#ff6b6b",
      gradient: "linear-gradient(135deg, #1a0a0a, #2d1515)",
    },
    {
      title: "GlowUp Studio",
      tag: "Beauty Salon",
      desc: "Booking-first website with automated appointment reminders via WhatsApp.",
      color: "#c084fc",
      gradient: "linear-gradient(135deg, #15081f, #221135)",
    },
    {
      title: "UrbanNest Realty",
      tag: "Real Estate",
      desc: "Property listing platform with AI chatbot qualifying leads 24/7.",
      color: "#38bdf8",
      gradient: "linear-gradient(135deg, #061520, #0c2233)",
    },
    {
      title: "FitForge",
      tag: "Fitness",
      desc: "Membership site with integrated class booking and Instagram DM funnel.",
      color: "#f97316",
      gradient: "linear-gradient(135deg, #1a0e05, #2d1a0a)",
    },
    {
      title: "ThreadVault",
      tag: "E-commerce",
      desc: "Shopify-powered streetwear store — 2.8× conversion rate after redesign.",
      color: "#b9ff66",
      gradient: "linear-gradient(135deg, #0a1505, #152208)",
    },
    {
      title: "Launchpad AI",
      tag: "Startup",
      desc: "SaaS landing page with waitlist automation and investor deck download.",
      color: "#facc15",
      gradient: "linear-gradient(135deg, #1a1505, #2d230a)",
    },
  ];

  grid.innerHTML = projects
    .map(
      (p, i) => `
    <div class="portfolio-card reveal" id="portfolio-card-${i}" style="--card-accent:${p.color}">
      <div class="portfolio-card__image" style="background:${p.gradient}">
        <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
          <div style="font-family:'Space Grotesk',sans-serif;font-size:2.5rem;font-weight:900;color:${p.color};opacity:0.15;letter-spacing:-0.04em;">
            ${p.title.split(" ")[0]}
          </div>
        </div>
        <div class="portfolio-card__overlay">
          <span class="portfolio-card__overlay-text">
            View Case Study <span>→</span>
          </span>
        </div>
      </div>
      <div class="portfolio-card__body">
        <span class="portfolio-card__tag" style="color:${p.color};background:${p.color}15;">${p.tag}</span>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </div>
    </div>
  `
    )
    .join("");

  // Re-init reveal for dynamically added cards
  initScrollReveal();
}

// ==============================================
// STAT COUNTER ANIMATION
// ==============================================
function initStatCounters() {
  const statEl = document.getElementById("stat-projects");
  if (!statEl) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateValue(statEl, 0, 50, 1500, "+");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  observer.observe(statEl);
}

function animateValue(el, start, end, duration, suffix = "") {
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const value = Math.floor(eased * (end - start) + start);
    el.textContent = value + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// ==============================================
// CONTACT FORM
// ==============================================
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const submitBtn = document.getElementById("form-submit");
    const originalText = submitBtn.innerHTML;

    // Visual feedback
    submitBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;">
        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
      </svg>
      Sending...
    `;
    submitBtn.disabled = true;

    // Simulate submission (replace with actual API call)
    setTimeout(() => {
      submitBtn.innerHTML = `✓ Call Locked In!`;
      submitBtn.style.background = "#22c55e";

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = "";
        submitBtn.disabled = false;
        form.reset();
      }, 3000);
    }, 1500);
  });
}

// Spin animation for loading indicator
const style = document.createElement("style");
style.textContent = `@keyframes spin { to { transform: rotate(360deg); } }`;
document.head.appendChild(style);
