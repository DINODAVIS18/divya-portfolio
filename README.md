# 🌟 V. Divya Vara Lakshmi — Professional Web3 Portfolio

A highly polished, responsive, and performance-optimized developer portfolio built with a modern stack (**React 19, Tailwind CSS, Vite, Lucide Icons, and Framer Motion**). It showcases smart contract engineering expertise, Web3 community-building leadership, and decentralized application projects.

---

## 🎨 Design Systems & Highlights

* **Solid Soft Emerald & Dark Slate Theme**:
  * **Light Mode**: Balanced layout featuring clean white canvases mixed with light mint panels (`bg-emerald-50/20`) for sections like **Skills** and **Projects**.
  * **Dark Mode**: Immersive deep theme using Slate/Navy dark variants (`bg-[#0B0F19]`) paired with subtle deep-green slate accents (`dark:bg-emerald-950/10`).
* **Micro-Animations & Visual Polish**:
  * Hover effects on buttons, links, and grid cards.
  * Adaptive scroll-triggered navigation header with a smooth blur backdrop and responsive bottom divider indicator.
* **Modern Identity Branding**:
  * Restored up-to-date **X (formerly Twitter)** brand vector paths inside the contact grid.
  * Enhanced dark-mode hover actions for instant tactile response across all mail, phone, and social widgets.

---

## 🛠️ Tech Stack & Dependencies

* **Core Framework**: [React 19.2](https://react.dev/)
* **Build tool**: [Vite 6.4](https://vite.dev/) (lightning-fast Hot Module Replacement)
* **Styling Engine**: [Tailwind CSS v3.4](https://tailwindcss.com/)
* **Iconography**: [Lucide React 0.469](https://lucide.dev/) + custom vector paths for modern brand logos
* **Animation Engine**: [Framer Motion 12.4](https://www.framer.com/motion/)

---

## 🚀 Getting Started (Local Development)

### Prerequisites

Ensure you have **Node.js** (v18+ recommended) and `npm` installed.

### 1. Installation

Clone this repository or navigate to this folder in your terminal, then install all project dependencies:

```bash
npm install
```

### 2. Launch Development Server

Start Vite's local dev server with hot reload support:

```bash
npm run dev
```

The application will launch locally at `http://localhost:5173`.

### 3. Production Build

To build a clean, bundled, and minified production build ready for static deployment (Vercel, Netlify, Github Pages, etc.):

```bash
npm run build
```

This generates optimized assets inside the `/dist` directory.

---

## 📂 Codebase & Folder Architecture

```text
├── index.html            # Entry HTML document (loads font families, sets meta tags)
├── tailwind.config.js    # Custom typography rules (Lora, Inter) & emerald palette colors
├── postcss.config.js     # PostCSS configuration for Tailwind
├── package.json          # Node scripts & dependency tree
├── src/
│   ├── main.jsx          # Entry point mounting App into DOM
│   ├── index.css         # Global Tailwind base styles, scroll behavior, and dark-mode settings
│   ├── App.jsx           # Root layout component orchestrating state & components
│   └── components/       # Functional page modules:
│       ├── Header.jsx    # Sticky navigation, mobile menu, and Light/Dark mode toggler
│       ├── Hero.jsx      # Animated bold landing header with custom bio copy
│       ├── About.jsx     # Biography profile covering Web3 engineering background
│       ├── Skills.jsx    # Grid containing primary tools, design platforms, and languages
│       ├── Experience.jsx# Timelines listing hackathons, guilds, and leadership wins
│       ├── Projects.jsx  # Card grid featuring source repositories & live demo links
│       ├── Contact.jsx   # Interactive cards for Email, Phone, and social handles (LinkedIn, GitHub, X)
│       └── Footer.jsx    # Clean copyright credit with minimal padding gaps
```

---

## 🤝 Collaborators & Customization Guide

For any team members or developers customizing or updating this portfolio, follow this quick checklist:

### ⚙️ How to Edit...

#### 1. Personal & Contact Info
* Open [Contact.jsx](file:///e:/some%20other%20works/Divya%20Portfolio/src/components/Contact.jsx) to modify telephone values, email addresses, and social profile links.
* The header also includes direct mail links; update it inside [Header.jsx](file:///e:/some%20other%20works/Divya%20Portfolio/src/components/Header.jsx).

#### 2. Profile Copy & Bio
* Update the primary intro inside [Hero.jsx](file:///e:/some%20other%20works/Divya%20Portfolio/src/components/Hero.jsx).
* Update academic background, years of experience, and long-form bio inside [About.jsx](file:///e:/some%20other%20works/Divya%20Portfolio/src/components/About.jsx).

#### 3. Core Tech Skills
* Manage the list of languages and developer tools in the `coreSkills` array inside [Skills.jsx](file:///e:/some%20other%20works/Divya%20Portfolio/src/components/Skills.jsx).

#### 4. Projects & Experiences
* Add new builds, YouTube demo links, or code repositories to the `projects` object array inside [Projects.jsx](file:///e:/some%20other%20works/Divya%20Portfolio/src/components/Projects.jsx).
* Modify past roles, hackathon wins, and guild memberships inside [Experience.jsx](file:///e:/some%20other%20works/Divya%20Portfolio/src/components/Experience.jsx).

### 🛠️ Code Conventions & Theme Consistency
* **Tailwind Modifiers**: Keep active use of `dark:` classes for all elements to ensure flawless dark-mode design continuity.
* **Component Design**: Maintain self-contained section files inside `src/components/` and import them directly into `src/App.jsx`.
* **Clean Borders**: Sections use full-width wrappers with relative styling for background highlights while centering content inside `<div className="max-w-6xl mx-auto px-6">`.
