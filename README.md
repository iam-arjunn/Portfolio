![Status](https://img.shields.io/badge/Status-Completed-brightgreen) ![Category](https://img.shields.io/badge/Category-Project-blue)

# Personal Portfolio

A clean, responsive personal portfolio website built with vanilla **HTML**, modular **CSS**, and **JavaScript** to showcase skills, experience, education, publications, awards, and contact information.

**Live Site:** [https://arjun-n.netlify.app/](https://arjun-n.netlify.app/)

Includes an automated GitHub Actions workflow (`.github/workflows/sync-project.yml`) to keep project information synchronized.

---

## Features

- **Modular Styling Architecture:** Dedicated stylesheets for each section (`styles.css`, `skills.css`, `eduction.css`, `publication.css`, `award.css`, `contact.css`, and `Complete.css`).
- **Interactive Functionality:** Client-side interactivity powered by vanilla JavaScript (`script.js`).
- **Rich Visual Assets:** Includes logos and imagery for technologies, organizations, education, awards, and social profiles:
  - Technologies: HTML, CSS, JavaScript, SAP UI5
  - Experience & Education: Deloitte, PSG College
  - Awards: `award1.png` – `award4.png`
  - Social & Contact: LinkedIn, Instagram, Email
- **Automated Sync Workflow:** GitHub Actions workflow (`.github/workflows/sync-project.yml`) to automate project updates.

---

## Project Structure

```text
Portfolio-main/
├── .github/
│   └── workflows/
│       └── sync-project.yml   # Automated GitHub Actions workflow
├── Index.html                 # Main portfolio page
├── script.js                  # Client-side interactivity
├── Complete.css               # Combined / layout styles
├── styles.css                 # Base global styles
├── skills.css                 # Skills section styles
├── eduction.css               # Education section styles
├── publication.css            # Publications section styles
├── award.css                  # Awards section styles
├── contact.css                # Contact section styles
├── your-photo.jpg             # Profile photo
├── award1.png - award4.png    # Award certificates / badges
├── html-logo.png              # Technology logos
├── css-logo.png
├── js-logo.png
├── sap-ui5-logo.png
├── deloitte-logo.png          # Organization & institution logos
├── psg-college-logo.jpg
├── email-logo.png             # Contact & social logos
├── instagram-logo.png
├── linkedin-logo.png
└── README.md
```

---

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/iam-arjunn/Portfolio.git
   cd Portfolio
   ```

2. **Open in your browser:**
   - Open `Index.html` directly in any web browser, or
   - Use the **Live Server** extension in VS Code for hot-reloading during development.

---

## Maintenance Notes

- **`desktop.ini`:** This is a Windows system file and can be safely removed and added to `.gitignore`.
- **File Naming:** Keep an eye on case sensitivity (`Index.html`) and spelling (`eduction.css`) when deploying to Linux-based hosts like GitHub Pages.
- **Image Optimization:** The award images (`award1.png` – `award4.png`) are ~1.5–2 MB each; compressing them to WebP or optimized PNGs will improve page load speed.

---
