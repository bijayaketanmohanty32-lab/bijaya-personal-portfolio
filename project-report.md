# Project Report: Personal Portfolio Website

- **Student Name:** Bijaya Ketan Mohanty
- **Course / Degree:** Bachelor of Technology (B.Tech)
- **Branch / Department:** Computer Science and Engineering (CSE)
- **Academic Year:** First Year
- **Institution:** Government College of Engineering, Kalahandi, Odisha, India
- **Email:** bijayaketanmohanty32@gmail.com
- **Location:** Kasarda, Cuttack, Odisha, India
- **Nationality:** Indian

---

## 1. Abstract

A personal portfolio website serves as an interactive academic and professional profile highlighting a student's educational background, technical capabilities, and engineering foundation. This project presents a responsive, modern personal portfolio website developed for **Bijaya Ketan Mohanty**, a First Year Computer Science and Engineering (CSE) student at Government College of Engineering, Kalahandi. Built strictly with standard **HTML5**, **CSS3 (Flexbox & Grid)**, and **Vanilla JavaScript (ES6+)**, the website operates with zero external frameworks or runtime dependencies while providing rich interactivity including theme toggling, scroll-triggered animations, interactive project dialogs, and client-side form validation.

---

## 2. Student Background & Academic Foundation

| Examination / Level | Institution | Academic Focus | Score / Status |
| --- | --- | --- | --- |
| **B.Tech (Current)** | Government College of Engineering, Kalahandi | Computer Science & Engineering | First Year Undergraduate |
| **Higher Secondary (12th)** | Career Focus Higher Secondary School | Science & Mathematics | **92.67%** |
| **Secondary (10th)** | Baleswar High School, Balada | General Sciences & Mathematics | **77.67%** |

---

## 3. Project Objectives

1. **Demonstrate Web Engineering Principles:** Construct a professional multi-section web application using native web standards (HTML5, CSS3, ES6+ JS) without third-party frameworks.
2. **Accurate Student Profile Representation:** Authentically display Bijaya Ketan Mohanty's First Year CSE student identity, location (Kasarda, Cuttack, Odisha), contact information, and verified academic percentages (92.67% in 12th, 77.67% in 10th) without fictional details.
3. **Accessibility & Semantic Architecture:** Implement standard HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), keyboard navigation, ARIA attributes, and focus management.
4. **Cross-Device Responsiveness:** Ensure seamless visual hierarchy and zero horizontal overflow across mobile (`390px`), tablet (`768px`), and desktop (`1280px+`) viewports.
5. **Interactive Client-Side Features:** Deliver an engaging user experience with dark/light theme switching, animated progress indicators, category filtering, accessible dialogs, and robust client-side form validation.

---

## 4. Methodology & Architecture

### 4.1 Separation of Concerns
The project strictly isolates structural markup, visual presentation, and interactive behavior:
- `index.html`: Semantic content hierarchy, accessible form elements, SVG vector icons, and structured metadata.
- `style.css`: Design system tokens (CSS custom properties), typography, Flexbox/Grid systems, keyframe animations, and responsive breakpoints.
- `script.js`: Modular event-driven JavaScript handling DOM interactions, `localStorage` persistence, `IntersectionObserver` animations, and modal state management.

### 4.2 Visual Design System
- **Dark Theme (Default):** Deep navy tones (`#070d1a`, `#0c1528`, `#111e38`) with sky blue (`#38bdf8`) and royal blue (`#3b82f6`) accents for high contrast and developer aesthetics.
- **Light Theme:** Soft ice-white background (`#f4f8ff`, `#ffffff`) with deep cobalt blue accents (`#0284c7`, `#1d4ed8`) accessible via `#theme-toggle`.
- **Typography & Assets:** Clean sans-serif system font stack with fluid clamping (`clamp()`) and authentic portrait photography (`assets/profile.jpg`).

---

## 5. Technical Implementation Details

### 5.1 Sections & Components
1. **Header & Navigation (`<header>`, `<nav>`):** Fixed glassmorphism bar featuring the `Bijaya Mohanty` brand mark, in-page navigation links with active highlight tracking on scroll, theme toggle button, and mobile hamburger drawer.
2. **Hero Section (`#hero`):** Greeting banner, B.Tech CSE First Year status badge, animated role typing effect, introductory summary, action buttons, academic score highlights (`92.67%` and `77.67%`), and framed student portrait.
3. **About Me (`#about`):** Detailed narrative of educational background from Cuttack, Odisha to GCE Kalahandi, 2×2 quick-facts grid, and clipboard email copy button with toast feedback.
4. **Education Timeline (`#education`):** Chronological timeline detailing Current B.Tech program at GCE Kalahandi, 12th Higher Secondary (92.67%), and 10th Secondary (77.67%) with coursework tags.
5. **Technical Skills (`#skills`):** Progress bar meters animating dynamically from `0%` to target percentages when scrolled into view.
6. **Projects (`#projects`):** Filterable category grid (`All`, `Web Apps`, `Python`, `Student Tools`) with interactive **View Details** popups supporting keyboard navigation and `Escape` key dismissal.
7. **Contact (`#contact`):** Direct contact card featuring email `bijayaketanmohanty32@gmail.com`, location `Kasarda, Cuttack, Odisha, India`, and a client-side validated message form.

---

## 6. Testing & Quality Verification

The website was systematically tested across multiple devices and browsers:
- **Visual Inspection:** Verified rendering of profile photograph (`assets/profile.jpg`), color palettes in both dark and light modes, and responsive grid layouts.
- **Navigation & Links:** Tested smooth scrolling for all anchor links, active section indicator, and back-to-top button.
- **Modal Dialogs:** Verified Resume Summary modal showing Bijaya's verified details, all 6 project detail popups, and keyboard focus trap.
- **Form Validation:** Tested empty form submission, invalid email format, character count updates, and valid submission feedback state.
- **Console & Performance:** Zero JavaScript runtime exceptions or network 404 errors.

---

## 7. Conclusion

The updated portfolio website successfully represents **Bijaya Ketan Mohanty**'s personal and academic identity as a First Year Computer Science and Engineering student at Government College of Engineering, Kalahandi. By combining standard-compliant HTML5, modular CSS, and performant vanilla JavaScript, the project delivers a high-quality, professional, and accessible web application suitable for academic submission and future professional opportunities.
