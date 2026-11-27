/* ==========================================================================
   PORTFOLIO INTERACTIVITY (script.js)
   Pure Vanilla JavaScript (no frameworks or external libraries)
   ========================================================================== */

// Wait until the HTML document has finished parsing before querying DOM elements
document.addEventListener("DOMContentLoaded", () => {
  initFuturisticBackground();
  initThemeToggle();
  initMobileNavigation();
  initRoleTypingEffect();
  initScrollEffects();
  initSkillBars();
  initProjectFilter();
  initModals();
  initClipboardButtons();
  initContactForm();
  updateFooterYear();
});

/* --------------------------------------------------------------------------
   1. DARK / LIGHT THEME TOGGLE (with localStorage persistence)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const htmlElement = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");

  // Read any previously saved theme from browser storage; default to "dark"
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  applyTheme(savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  function applyTheme(theme) {
    htmlElement.setAttribute("data-theme", theme);
    const isLight = theme === "light";
    themeToggleBtn.setAttribute("aria-pressed", String(isLight));
    themeToggleBtn.setAttribute(
      "aria-label",
      isLight ? "Switch to dark theme" : "Switch to light theme"
    );
  }
}

/* --------------------------------------------------------------------------
   2. MOBILE NAVIGATION MENU & ACTIVE LINK TRACKING
   -------------------------------------------------------------------------- */
function initMobileNavigation() {
  const menuToggleBtn = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  function setMenuState(isOpen) {
    navMenu.classList.toggle("open", isOpen);
    menuToggleBtn.classList.toggle("open", isOpen);
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
    menuToggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  menuToggleBtn.addEventListener("click", () => {
    const isCurrentlyOpen = navMenu.classList.contains("open");
    setMenuState(!isCurrentlyOpen);
  });

  // Automatically close mobile menu after clicking any navigation link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  // Close mobile menu when pressing the Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      setMenuState(false);
    }
  });
}

/* --------------------------------------------------------------------------
   3. HERO SUBTITLE TYPING EFFECT
   Cycles smoothly through student roles in the hero section.
   -------------------------------------------------------------------------- */
function initRoleTypingEffect() {
  const roleElement = document.getElementById("typed-role");
  if (!roleElement) return;

  // Skip animation if the user prefers reduced motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    roleElement.textContent = "Web Developer";
    return;
  }

  const roles = [
    "CSE Undergraduate",
    "Tech Enthusiast",
    "Problem Solver",
    "Web Explorer"
  ];

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  function tick() {
    const currentWord = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
      roleElement.textContent = currentWord.slice(0, charIndex);
    } else {
      charIndex++;
      roleElement.textContent = currentWord.slice(0, charIndex);
    }

    let delay = isDeleting ? 55 : 95;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = 1700; // Pause when the full phrase is visible
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 320;
    }

    setTimeout(tick, delay);
  }

  // Start cycling after an initial pause
  setTimeout(tick, 1800);
}

/* --------------------------------------------------------------------------
   4. SCROLL EFFECTS: HEADER SHADOW, ACTIVE NAV LINK, REVEAL & BACK-TO-TOP
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const header = document.getElementById("site-header");
  const backToTopBtn = document.getElementById("back-to-top");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const revealItems = document.querySelectorAll(".reveal");

  // Update header shadow, back-to-top button visibility, and active nav item
  function handleScroll() {
    const scrollY = window.scrollY;

    header.classList.toggle("scrolled", scrollY > 20);
    backToTopBtn.classList.toggle("visible", scrollY > 360);

    // Highlight the navigation link matching the current viewport section
    let currentSectionId = "";
    sections.forEach((section) => {
      const top = section.offsetTop - 130;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", targetId === currentSectionId);
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll(); // Run once on initial page load

  // Smooth scroll back to top
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Reveal elements softly as they enter the screen using IntersectionObserver
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    // Fallback for very old browsers
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
}

/* --------------------------------------------------------------------------
   5. ANIMATED SKILL BARS
   Animates bar widths and counts percentages from 0% up to data-level%.
   -------------------------------------------------------------------------- */
function initSkillBars() {
  const skillsSection = document.getElementById("skills");
  const skillFills = document.querySelectorAll(".skill-fill");
  const skillPercents = document.querySelectorAll(".skill-percent");
  let hasAnimated = false;

  function animateSkills() {
    if (hasAnimated) return;
    hasAnimated = true;

    skillFills.forEach((bar) => {
      const targetLevel = bar.getAttribute("data-level");
      bar.style.width = `${targetLevel}%`;
    });

    skillPercents.forEach((label) => {
      const target = Number(label.getAttribute("data-target"));
      animateCounter(label, target, 900);
    });
  }

  function animateCounter(element, targetValue, durationMs) {
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const currentValue = Math.round(progress * targetValue);
      element.textContent = `${currentValue}%`;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window && skillsSection) {
    const skillObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateSkills();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    skillObserver.observe(skillsSection);
  } else {
    animateSkills();
  }
}

/* --------------------------------------------------------------------------
   6. PROJECT CATEGORY FILTER
   Shows/hides project cards smoothly based on the selected category pill.
   -------------------------------------------------------------------------- */
function initProjectFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.getAttribute("data-filter");

      // Update active button styling and aria-pressed state for screen readers
      filterButtons.forEach((btn) => {
        const isSelected = btn === button;
        btn.classList.toggle("active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
      });

      // Show matching cards and hide others
      projectCards.forEach((card) => {
        const categories = card.getAttribute("data-category").split(" ");
        const shouldShow =
          selectedFilter === "all" || categories.includes(selectedFilter);

        card.classList.toggle("hidden-card", !shouldShow);
        if (shouldShow) {
          card.classList.add("is-visible");
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. ACCESSIBLE MODAL (PROJECT DETAILS & RESUME SUMMARY)
   -------------------------------------------------------------------------- */
function initModals() {
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalDialog = modalBackdrop.querySelector(".modal-dialog");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalFooter = document.getElementById("modal-footer");

  const openResumeBtn = document.getElementById("open-resume-btn");
  const projectDetailButtons = document.querySelectorAll(".project-details-btn");

  let lastFocusedElement = null;

  // PLACEHOLDER PROJECTS: Replace titles, summaries, highlights, and repoUrl with your own projects
  const projectDetails = {
    planner: {
      eyebrow: "Web App & Productivity (Sample Project)",
      title: "Campus Study Planner",
      summary:
        "A study organizer web app designed to track weekly coursework, deadlines, and focused 25-minute Pomodoro study sessions without requiring an account.",
      highlights: [
        "Saves tasks, course tags, and completed study streaks directly in LocalStorage.",
        "Keyboard-accessible task checkboxes and mobile-friendly card layout.",
        "Built with pure HTML5, CSS Grid, and modular JavaScript event delegation."
      ],
      repoUrl: "https://github.com" // PLACEHOLDER: Replace with your repository URL
    },
    visualizer: {
      eyebrow: "Algorithms & Education (Sample Project)",
      title: "Sorting Algorithm Visualizer",
      summary:
        "An interactive learning tool built to visually compare how sorting algorithms behave on random and nearly-sorted arrays.",
      highlights: [
        "Supports Bubble Sort, Merge Sort, and Quick Sort step animations.",
        "Includes array size slider, animation speed selector, and comparison counter.",
        "Uses async/await timing helpers to pause and highlight active array swaps."
      ],
      repoUrl: "https://github.com" // PLACEHOLDER: Replace with your repository URL
    },
    gpa: {
      eyebrow: "Python CLI Project (Sample Project)",
      title: "Smart GPA & Course Forecaster",
      summary:
        "A lightweight Python command-line utility that calculates cumulative GPA and estimates the scores needed on upcoming finals to reach target grades.",
      highlights: [
        "Parses course credits and grade weights with clear terminal validation.",
        "Exports clean semester breakdowns into CSV spreadsheets.",
        "Covered by automated unit tests for edge-case grading scales."
      ],
      repoUrl: "https://github.com" // PLACEHOLDER: Replace with your repository URL
    },
    weather: {
      eyebrow: "Responsive Web Dashboard (Sample Project)",
      title: "Weather & Campus Commute Hub",
      summary:
        "A weather dashboard concept showing hourly conditions, UV alerts, and Celsius/Fahrenheit toggling in one distraction-free layout.",
      highlights: [
        "Instant Celsius / Fahrenheit toggle stored in user preferences.",
        "Graceful loading states and friendly fallback messages for network errors.",
        "Adaptive CSS Grid layout spanning 1 to 3 columns across devices."
      ],
      repoUrl: "https://github.com" // PLACEHOLDER: Replace with your repository URL
    },
    notes: {
      eyebrow: "Student Tool (Sample Project)",
      title: "Lecture Note Markdown Vault",
      summary:
        "A fast browser-based note organizer built for technical lectures, allowing instant filtering by course code and keyword.",
      highlights: [
        "Live instant search across note titles, tags, and body text.",
        "Auto-saves drafts locally so notes are preserved between sessions.",
        "Supports dark navy and high-contrast light modes for comfortable reading."
      ],
      repoUrl: "https://github.com" // PLACEHOLDER: Replace with your repository URL
    },
    snippets: {
      eyebrow: "Developer Utility (Sample Project)",
      title: "Code Snippet Organizer",
      summary:
        "A searchable reference vault for frequently used SQL joins, Python file helpers, and CSS Grid patterns.",
      highlights: [
        "One-click copy button with instant toast confirmation.",
        "Categorized JSON data model for easy expansion.",
        "Clean monospace code preview cards."
      ],
      repoUrl: "https://github.com" // PLACEHOLDER: Replace with your repository URL
    }
  };

  function openModal({ eyebrow, title, bodyHtml, footerHtml }) {
    lastFocusedElement = document.activeElement;
    modalEyebrow.textContent = eyebrow;
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modalFooter.innerHTML = footerHtml;

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    modalDialog.focus();
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  // Open Resume Summary Modal with verified student details
  if (openResumeBtn) {
    openResumeBtn.addEventListener("click", () => {
      openModal({
        eyebrow: "Academic & Technical Profile",
        title: "Bijaya Ketan Mohanty — Resume Summary",
        bodyHtml: `
          <p><strong>Undergraduate Education:</strong> B.Tech in Computer Science and Engineering (First Year), Government College of Engineering, Kalahandi</p>
          <p><strong>Personal Details:</strong> Kasarda, Cuttack, Odisha, India &bull; Indian</p>
          <p><strong>Academic Records:</strong></p>
          <ul>
            <li><strong>12th Higher Secondary:</strong> Career Focus Higher Secondary School &bull; <strong>92.67%</strong></li>
            <li><strong>10th Secondary:</strong> Baleswar High School, Balada &bull; <strong>77.67%</strong></li>
            <li><strong>Current Academic Program:</strong> First Year CSE focusing on programming fundamentals, engineering mathematics, and web technologies</li>
          </ul>
        `,
        footerHtml: `
          <a href="#contact" class="btn btn-primary btn-sm" id="modal-contact-link">Contact Me</a>
          <a href="#education" class="btn btn-secondary btn-sm" id="modal-projects-link">View Education</a>
        `
      });

      // Close modal automatically when clicking an in-page link inside the modal footer
      modalFooter.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeModal);
      });
    });
  }

  // Open Project Details Modal for each card
  projectDetailButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.getAttribute("data-project");
      const project = projectDetails[key];
      if (!project) return;

      const listItems = project.highlights.map((item) => `<li>${item}</li>`).join("");

      openModal({
        eyebrow: project.eyebrow,
        title: project.title,
        bodyHtml: `
          <p>${project.summary}</p>
          <ul>${listItems}</ul>
        `,
        footerHtml: `
          <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            View on GitHub
          </a>
          <button type="button" class="btn btn-ghost btn-sm" id="modal-close-inline">Close</button>
        `
      });

      const inlineClose = document.getElementById("modal-close-inline");
      if (inlineClose) {
        inlineClose.addEventListener("click", closeModal);
      }
    });
  });

  modalCloseBtn.addEventListener("click", closeModal);

  // Close modal when clicking the dark backdrop outside the dialog box
  modalBackdrop.addEventListener("click", (event) => {
    if (event.target === modalBackdrop) {
      closeModal();
    }
  });

  // Close modal on Escape key and trap Tab focus inside the open dialog
  document.addEventListener("keydown", (event) => {
    if (modalBackdrop.hidden) return;

    if (event.key === "Escape") {
      closeModal();
      return;
    }

    if (event.key === "Tab") {
      const focusable = modalDialog.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

/* --------------------------------------------------------------------------
   8. COPY EMAIL TO CLIPBOARD + TOAST NOTIFICATION
   -------------------------------------------------------------------------- */
function initClipboardButtons() {
  const copyButtons = [
    document.getElementById("copy-email-btn"),
    document.getElementById("contact-copy-btn")
  ].filter(Boolean);

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email");
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard!`);
      } catch {
        // Fallback if clipboard API is unavailable in a restricted context
        showToast(`Email: ${email}`);
      }
    });
  });
}

let toastTimerId;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(toastTimerId);
  toastTimerId = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

/* --------------------------------------------------------------------------
   9. CONTACT FORM CLIENT-SIDE VALIDATION
   Validates fields both while typing/blurring and on submit.
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const charCounter = document.getElementById("char-counter");
  const formStatus = document.getElementById("form-status");

  // Regular expression to verify a basic valid email structure
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Define validation rules for each input in one clean place
  const validators = {
    name: (value) => {
      if (!value) return "Please enter your full name.";
      if (value.length < 2) return "Name must be at least 2 characters.";
      return "";
    },
    email: (value) => {
      if (!value) return "Please enter your email address.";
      if (!emailPattern.test(value)) return "Please enter a valid email (e.g. name@example.com).";
      return "";
    },
    subject: (value) => {
      if (!value) return "Please add a subject for your message.";
      if (value.length < 3) return "Subject must be at least 3 characters.";
      return "";
    },
    message: (value) => {
      if (!value) return "Please write a brief message.";
      if (value.length < 10) return "Message must be at least 10 characters long.";
      return "";
    }
  };

  function validateField(input) {
    const fieldName = input.id;
    const errorElement = document.getElementById(`${fieldName}-error`);
    const trimmedValue = input.value.trim();
    const errorText = validators[fieldName](trimmedValue);

    errorElement.textContent = errorText;
    input.classList.toggle("invalid", Boolean(errorText));
    input.classList.toggle("valid", !errorText);
    input.setAttribute("aria-invalid", String(Boolean(errorText)));

    return !errorText;
  }

  // Update character counter as the user types in the message box
  messageInput.addEventListener("input", () => {
    charCounter.textContent = `${messageInput.value.length} / 500`;
    if (messageInput.classList.contains("invalid") || messageInput.value.trim().length >= 10) {
      validateField(messageInput);
    }
  });

  // Live validation feedback when leaving a field or fixing an invalid field
  [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.classList.contains("invalid")) {
        validateField(input);
      }
    });
  });

  // Handle form submission
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent page reload so JavaScript handles submission

    const inputs = [nameInput, emailInput, subjectInput, messageInput];
    const results = inputs.map((input) => validateField(input));
    const isFormValid = results.every(Boolean);

    if (!isFormValid) {
      formStatus.hidden = false;
      formStatus.className = "form-status error";
      formStatus.textContent = "Please fix the highlighted fields above before sending.";

      // Focus the first invalid field for accessibility
      const firstInvalid = inputs.find((input) => input.classList.contains("invalid"));
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Frontend-only simulation: validates inputs in the browser without sending a network request
    const senderName = nameInput.value.trim();
    const senderEmail = emailInput.value.trim();

    formStatus.hidden = false;
    formStatus.className = "form-status success";
    formStatus.textContent = `Thanks, ${senderName}! Your message from ${senderEmail} passed client-side validation. (Frontend-only demo: no email was sent to a server.)`;

    // Reset form fields and validation styles cleanly
    form.reset();
    charCounter.textContent = "0 / 500";
    inputs.forEach((input) => {
      input.classList.remove("valid", "invalid");
      input.removeAttribute("aria-invalid");
    });

    showToast("Message validated & submitted!");
  });
}

/* --------------------------------------------------------------------------
   10. AUTOMATIC FOOTER COPYRIGHT YEAR
   -------------------------------------------------------------------------- */
function updateFooterYear() {
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
}

/* --------------------------------------------------------------------------
   11. FUTURISTIC INTERACTIVE ANIMATED BACKGROUND
   Canvas constellation mesh, floating particles, interactive mouse repulsion,
   proximity connection beams, parallax motion, and mouse spotlight.
   Optimized with requestAnimationFrame, visibility change pause, and mobile throttling.
   -------------------------------------------------------------------------- */
function initFuturisticBackground() {
  const canvas = document.getElementById("bg-canvas");
  const mouseGlow = document.getElementById("bg-mouse-glow");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Track viewport dimensions and DPR (capped at 2 for battery efficiency)
  let width = 0;
  let height = 0;
  let dpr = 1;

  // Mouse state with smooth target interpolation (lerp)
  const mouse = {
    x: -1000,
    y: -1000,
    targetX: -1000,
    targetY: -1000,
    radius: 150,
    radiusSq: 150 * 150,
    isInside: false
  };

  // Parallax offsets
  let scrollParallaxY = 0;
  let targetScrollY = 0;

  // Particle color palettes for dark and light themes
  const darkPalette = [
    { r: 56, g: 189, b: 248 },   // Electric Sky Blue (#38bdf8)
    { r: 6, g: 182, b: 212 },    // Cyber Cyan (#06b6d4)
    { r: 96, g: 165, b: 250 },   // Soft Royal Blue (#60a5fa)
    { r: 168, g: 85, b: 247 },   // Futuristic Violet (#a855f7)
    { r: 224, g: 242, b: 254 }   // Ice White (#e0f2fe)
  ];

  const lightPalette = [
    { r: 2, g: 132, b: 199 },    // Deep Sky Blue (#0284c7)
    { r: 8, g: 145, b: 178 },    // Deep Cyan (#0891b2)
    { r: 37, g: 99, b: 235 },    // Cobalt Blue (#2563eb)
    { r: 124, g: 58, b: 237 },   // Vivid Violet (#7c3aed)
    { r: 79, g: 70, b: 229 }     // Indigo (#4f46e5)
  ];

  function getPalette() {
    return document.documentElement.getAttribute("data-theme") === "light"
      ? lightPalette
      : darkPalette;
  }

  // Particle Class
  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = initial ? Math.random() * width : (Math.random() < 0.5 ? 0 : width);
      this.y = initial ? Math.random() * height : Math.random() * height;
      
      const speed = 0.22 + Math.random() * 0.42;
      const angle = Math.random() * Math.PI * 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;

      this.radius = 0.9 + Math.random() * 1.8;
      this.baseAlpha = 0.25 + Math.random() * 0.55;
      this.pulseSpeed = 0.015 + Math.random() * 0.03;
      this.pulsePhase = Math.random() * Math.PI * 2;
      this.colorIndex = Math.floor(Math.random() * 5);
    }

    update() {
      if (isReducedMotion) return;

      this.pulsePhase += this.pulseSpeed;

      // Natural floating movement
      this.x += this.vx;
      this.y += this.vy;

      // Screen boundary wrapping
      if (this.x < -20) this.x = width + 20;
      else if (this.x > width + 20) this.x = -20;
      if (this.y < -20) this.y = height + 20;
      else if (this.y > height + 20) this.y = -20;

      // Mouse proximity interaction (smooth repulsion force)
      if (mouse.isInside) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < mouse.radiusSq && distSq > 0.01) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / mouse.radius) * 1.8;
          this.x += (dx / dist) * force;
          this.y += (dy / dist) * force;
        }
      }
    }

    draw(ctx, palette, offsetX) {
      const color = palette[this.colorIndex];
      const alphaPulse = Math.sin(this.pulsePhase) * 0.2;
      const alpha = Math.max(0.1, Math.min(1, this.baseAlpha + alphaPulse));

      const drawX = this.x + offsetX;
      const drawY = this.y;

      ctx.beginPath();
      ctx.arc(drawX, drawY, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
      ctx.shadowColor = `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha * 0.8})`;
      ctx.shadowBlur = this.radius * 3.5;
      ctx.fill();
    }
  }

  // Particle management
  let particles = [];

  function configureParticles() {
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    
    // Scale count gracefully based on viewport area and device class
    let count;
    if (isMobile) {
      count = Math.min(Math.floor((width * height) / 16000), 55);
    } else if (isTablet) {
      count = Math.min(Math.floor((width * height) / 12000), 95);
    } else {
      count = Math.min(Math.floor((width * height) / 9500), 160);
    }
    count = Math.max(count, 35);

    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.scale(dpr, dpr);
    configureParticles();
  }

  window.addEventListener("resize", resize, { passive: true });
  resize();

  // Mouse & Touch listeners for interactivity and spotlight aura
  function updateMouse(x, y) {
    mouse.targetX = x;
    mouse.targetY = y;
    mouse.isInside = true;
    if (mouseGlow) {
      mouseGlow.style.opacity = "1";
    }
  }

  window.addEventListener("mousemove", (e) => {
    updateMouse(e.clientX, e.clientY);
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (e.touches.length > 0) {
      updateMouse(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    mouse.isInside = false;
    mouse.targetX = -1000;
    mouse.targetY = -1000;
    if (mouseGlow) {
      mouseGlow.style.opacity = "0";
    }
  });

  window.addEventListener("touchend", () => {
    mouse.isInside = false;
    if (mouseGlow) {
      mouseGlow.style.opacity = "0";
    }
  }, { passive: true });

  window.addEventListener("scroll", () => {
    targetScrollY = window.scrollY;
  }, { passive: true });

  // Main Animation Loop with Performance Optimizations
  let animationFrameId = null;
  let isRunning = true;

  function render() {
    if (!isRunning) return;

    // Smoothly interpolate mouse position (lerp)
    if (mouse.isInside) {
      mouse.x += (mouse.targetX - mouse.x) * 0.12;
      mouse.y += (mouse.targetY - mouse.y) * 0.12;
    } else {
      mouse.x = -1000;
      mouse.y = -1000;
    }

    // Smoothly interpolate scroll parallax
    scrollParallaxY += (targetScrollY - scrollParallaxY) * 0.08;

    // Move mouse spotlight aura
    if (mouseGlow && mouse.isInside) {
      mouseGlow.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.shadowBlur = 0;

    const palette = getPalette();
    const isMobile = width < 768;
    const maxLineDist = isMobile ? 80 : 110;
    const maxLineDistSq = maxLineDist * maxLineDist;
    const mouseBeamDist = 135;
    const mouseBeamDistSq = mouseBeamDist * mouseBeamDist;

    // Subtle parallax shift
    const parallaxX = mouse.isInside ? (mouse.x - width / 2) * 0.015 : 0;

    // 1. Update and draw particles
    const len = particles.length;
    for (let i = 0; i < len; i++) {
      particles[i].update();
      particles[i].draw(ctx, palette, parallaxX);
    }

    // 2. Connect nearby particles with thin glowing constellation lines
    ctx.shadowBlur = 0;
    for (let i = 0; i < len; i++) {
      const pi = particles[i];
      const xi = pi.x + parallaxX;
      const yi = pi.y;

      for (let j = i + 1; j < len; j++) {
        const pj = particles[j];
        const xj = pj.x + parallaxX;
        const yj = pj.y;

        const dx = xi - xj;
        const dy = yi - yj;
        const distSq = dx * dx + dy * dy;

        if (distSq < maxLineDistSq) {
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / maxLineDist) * 0.20;
          const ci = palette[pi.colorIndex];

          ctx.beginPath();
          ctx.moveTo(xi, yi);
          ctx.lineTo(xj, yj);
          ctx.strokeStyle = `rgba(${ci.r}, ${ci.g}, ${ci.b}, ${alpha})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }

      // 3. Connect particles directly to the interactive mouse cursor
      if (mouse.isInside) {
        const dmx = xi - mouse.x;
        const dmy = yi - mouse.y;
        const mDistSq = dmx * dmx + dmy * dmy;

        if (mDistSq < mouseBeamDistSq) {
          const mDist = Math.sqrt(mDistSq);
          const mAlpha = (1 - mDist / mouseBeamDist) * 0.38;
          const ci = palette[pi.colorIndex];

          ctx.beginPath();
          ctx.moveTo(xi, yi);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${ci.r}, ${ci.g}, ${ci.b}, ${mAlpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    if (!isReducedMotion) {
      animationFrameId = requestAnimationFrame(render);
    }
  }

  // Start animation loop
  render();

  // Battery saving: Pause loop when user switches tab or minimizes window
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      isRunning = false;
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    } else {
      if (!isRunning && !isReducedMotion) {
        isRunning = true;
        animationFrameId = requestAnimationFrame(render);
      }
    }
  });
}
