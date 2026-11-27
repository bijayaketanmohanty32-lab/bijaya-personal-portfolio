# Personal Portfolio Website — Bijaya Ketan Mohanty

A modern, responsive, and accessible **Personal Portfolio Website** designed for **Bijaya Ketan Mohanty**, First Year Computer Science and Engineering (CSE) undergraduate student at **Government College of Engineering, Kalahandi**, Odisha, India.

Built using semantic **HTML5**, **CSS3** (Flexbox, Grid, CSS Variables), and **Vanilla JavaScript (ES6+)** with zero external frameworks or libraries.

---

## 1. Student Profile & Verified Details

- **Name:** Bijaya Ketan Mohanty
- **Program:** Bachelor of Technology (B.Tech) in Computer Science and Engineering (CSE)
- **Academic Year:** First Year Undergraduate
- **Institution:** Government College of Engineering, Kalahandi, Odisha, India
- **Email:** [bijayaketanmohanty32@gmail.com](mailto:bijayaketanmohanty32@gmail.com)
- **Location:** Kasarda, Cuttack, Odisha, India
- **Nationality:** Indian

### Academic Records
- **Higher Secondary Education (12th):** Career Focus Higher Secondary School — **92.67%**
- **Secondary Education (10th):** Baleswar High School, Balada — **77.67%**

---

## 2. Key Website Features

1. **Dark Navy & Blue Design System:**
   - Deep navy background (`#070d1a`, `#0c1528`, `#111e38`) accented with electric blue (`#38bdf8`) and royal blue (`#3b82f6`).
   - Built-in theme switcher (`#theme-toggle`) allowing users to toggle between Dark and Light mode (`data-theme="light"`), with preferences saved in `localStorage`.
2. **Hero Section:**
   - Highlights name, student status pill ("B.Tech CSE Student • First Year"), dynamic role cycler (`#typed-role`), direct action buttons (`View Projects`, `Contact Me`, `Resume Summary`), academic score cards (92.67% and 77.67%), and authentic portrait photo (`assets/profile.jpg`).
3. **About Me Section:**
   - Authentic narrative detailing background, academic journey from Cuttack, Odisha to GCE Kalahandi, 2×2 quick-facts grid, and email copy button with toast notification.
4. **Education Timeline:**
   - Clean vertical timeline displaying Current Degree at GCE Kalahandi, 12th Standard (92.67%), and 10th Standard (77.67%) with prominent score badges.
5. **Technical Skills Section:**
   - 3 categorized skill cards with 12 animated progress bars (`HTML5`, `CSS3`, `JavaScript`, `Python`, `Java`, `SQL`, etc.) that animate on scroll using `IntersectionObserver` and `requestAnimationFrame`.
6. **Projects Section:**
   - Categorized project cards with filter controls (`All`, `Web Apps`, `Python`, `Student Tools`) and accessible **View Details** popups with focus trapping and `Escape` key support.
7. **Contact Section:**
   - Direct email link, location, copy button, and a client-side validated form (`#contact-form`) with real-time error messages, character counter, and frontend-only confirmation feedback.
8. **Responsive Across Devices:**
   - Fluid layout optimized for desktop (`>= 993px`), tablet (`768px – 992px`), and mobile (`<= 767px`) with slide-down mobile hamburger menu.

---

## 3. Technology Stack

- **HTML5:** Semantic landmark structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), inline SVG icons, skip link, and accessible ARIA attributes.
- **CSS3:** Custom properties (CSS variables), Flexbox, CSS Grid, smooth transitions, and responsive media queries.
- **Vanilla JavaScript (ES6+):** Pure browser APIs (`IntersectionObserver`, `localStorage`, `navigator.clipboard`, event delegation) without React, Bootstrap, or jQuery.

---

## 4. Folder Structure

```text
c:\project\
├── index.html          # Semantic HTML5 homepage with verified student information
├── style.css           # Dark navy/blue & light theme styles, Grid/Flexbox layouts, responsive media queries
├── script.js           # Theme toggle, mobile menu, scroll reveal, skill bars, filters, modals, form validation
├── README.md           # Documentation of the project, features, and setup
├── project-report.md   # Formal academic project report
└── assets/
    └── profile.jpg     # Photograph of Bijaya Ketan Mohanty
```

---

## 5. How to Run Locally

### Option 1: Open Directly in Any Browser
1. Navigate to the project directory: `c:\project`.
2. Double-click `index.html` to open it in Chrome, Edge, Firefox, or Safari.

### Option 2: Run with a Local Web Server
Using Python:
```bash
python -m http.server 5500
```
Then open `http://127.0.0.1:5500/` in your browser.

---

## 6. Contact Form Behavior

The contact form operates on the client side for demonstration and academic evaluation:
- Validates inputs (name length, email syntax, subject, message min 10 characters) and displays immediate feedback.
- No backend server or database is required to run the portfolio.
