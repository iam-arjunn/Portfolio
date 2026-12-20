# Arjun N — Portfolio

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deployed_on-GitHub_Pages-181717?logo=github)

A modern, responsive personal portfolio built with **React 18**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**, showcasing my work as a **Senior Analyst @ Accenture**, **SAP BTP Developer**, and **AI Application Engineer**.

## Live Demo
- **GitHub Pages:** https://iam-arjunn.github.io/Portfolio/
- **Netlify:** https://arjun-n.netlify.app/

## Features
- **Modern Dark + Yellow Glassmorphic Theme:** High-contrast dark UI (`#0b0f19`) accented with yellow/amber (`#facc15` / `#f59e0b`) highlights and smooth hover animations.
- **Smart "Contact Me" Email Handler:** Automatically opens the native mail app (`mailto:`) on mobile devices and launches Gmail Web Compose directly in a new tab on desktop browsers.
- **Clean Experience & Education Timeline:** Company logo slots (Accenture & Deloitte) with a minimal, distraction-free timeline and PSG College of Technology education details.
- **Full-Width Certification Cards:** Edge-to-edge certificate displays with Credly verification links (`Show Credential`).
- **Interactive Horizontal Skills Carousel:** Scrollable card deck featuring left/right arrow controls and hover overlays revealing the matching certification and credential link.
- **Flexible Awards Layout:** Automatically adapts to display 1 centered photo or a 2x2 grid of up to 4 photos per award card.
- **Automated CI/CD Deployment:** Builds and deploys directly to GitHub Pages via GitHub Actions.

## Tech Stack
- **Frontend:** React 18, Vite 6
- **Styling:** Tailwind CSS 3, custom glassmorphism utilities
- **Animations & Icons:** Framer Motion, Lucide React
- **Deployment:** GitHub Actions → GitHub Pages

## Project Structure
```text
Portfolio/
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD pipeline
├── public/assets/                 # Images, logos, certificates, awards
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Certifications.jsx
│   │   ├── Skills.jsx
│   │   ├── Awards.jsx
│   │   └── Contact.jsx
│   ├── data/portfolioData.js      # Centralized portfolio content
│   ├── utils/openSmartEmail.js    # Mobile/desktop smart email handler
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
└── vite.config.js
```

## Local Setup
1. **Clone the repository**
   ```bash
   git clone https://github.com/iam-arjunn/Portfolio.git
   cd Portfolio
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Run the development server**
   ```bash
   npm run dev
   ```
4. **Build for production**
   ```bash
   npm run build
   ```

## Customization
All personal details, experience, certifications, skills, and awards are managed in a single file: **`src/data/portfolioData.js`**.
Make sure all asset paths use relative paths (`./assets/...`) so they resolve properly on GitHub Pages.

## Connect
- **LinkedIn:** [linkedin.com/in/n-arjun](https://www.linkedin.com/in/n-arjun/)
- **GitHub:** [github.com/iam-arjunn](https://github.com/iam-arjunn)
- **Email:** arjun.n.social.media@gmail.com