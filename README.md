# Aman Verma — Full Stack Developer Portfolio

A clean, modern portfolio inspired by the **iPortfolio** layout architecture (fixed left dark-navy `#040b14` sidebar, alternating `#ffffff` and `#f4fafd` content sections, `#149ddd` cyan-blue accent, typing hero subtitle, 2-column resume timeline, and filterable portfolio grid).

Built with **React.js**, **Vite**, **Tailwind CSS v4**, **GSAP (ScrollTrigger)**, **Lenis Smooth Scrolling**, and **Lucide React**.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Editing Your Content

All portfolio data lives in `src/data/`:

- `src/data/siteConfig.js` — Name, typing roles, bio, email, GitHub, **LinkedIn URL placeholder**, stats, and `VITE_CONTACT_ENDPOINT`.
- `src/data/skills.js` — Resume-verified technical skill categories (no arbitrary proficiency ratings).
- `src/data/projects.js` — Featured projects, filter groups, and editable `githubUrl` / `liveUrl` fields.
- `src/data/experience.js` — Instep Technology, Code Harmony, and Internshala Training timeline.
- `src/data/education.js` — MCA & B.Sc. Computer Science.
- `src/data/services.js` — Six services aligned with actual technical skills.
- `src/data/achievements.js` — Verified awards, scholarship, and recognition.

### Adding Your Profile Photo
Drop your photo into `src/assets/images/` and pass it into both `<Navbar profileImage={photo} />` and `<About profileImage={photo} />` in `src/App.jsx`.

### Contact Form Backend
Set `VITE_CONTACT_ENDPOINT` in a local `.env` file (e.g., Formspree URL) for direct server submission. When unset, submitting opens a validated `mailto:` draft to `aman.verma2001@yahoo.com`.
