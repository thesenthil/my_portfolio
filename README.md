# Senthil — Personal Portfolio

## Project Overview
- **Name**: Senthil's Portfolio
- **Goal**: A responsive, dark-tech personal portfolio showcasing profile, skills, education, projects, experience, achievements, and contact info for Senthil, a Computer Science Engineering student and Full Stack / AI-ML developer.
- **Features**:
  - Fixed navigation bar with active-link highlighting and mobile hamburger menu
  - Animated hero section with scramble-text effect and quick facts
  - About section with bento-grid layout, animated CGPA/project counters
  - Skills section with tag clouds + animated proficiency bars
  - Education & Research section (two-column layout)
  - 9 project cards linking to GitHub repos
  - Experience timeline (internships)
  - Achievements & certifications list
  - Contact section with validated form (client-side) + direct email/phone/social links
  - Dark/Light mode toggle (persisted via localStorage)
  - 4-color accent theme switcher (click the "S." logo)
  - Smooth scrolling, scroll-reveal animations, custom cursor & magnetic buttons, 3D tilt cards on desktop
  - Fully responsive (mobile, tablet, desktop)

## URLs
- **Production**: (added after deployment)
- **Local dev**: http://localhost:3000

## Tech Stack
- Hono (backend routing / static file serving) + TypeScript (JSX)
- Vite build → Cloudflare Pages (`@hono/vite-build/cloudflare-pages`)
- Vanilla CSS (CSS variables for theming) — no framework
- Vanilla JavaScript (no build-time JS framework) for all interactivity
- Font Awesome (icons), Google Fonts (Space Grotesk / Manrope)

## Project Structure
```
webapp/
├── src/
│   ├── index.tsx      # All page sections (Hono JSX)
│   └── renderer.tsx   # HTML shell / <head> tags
├── public/
│   ├── Senthil_Resume.pdf   # Downloadable resume
│   └── static/
│       ├── style.css  # All styling incl. dark/light themes
│       ├── app.js     # Nav, theme toggle, smooth scroll, form validation, animations
│       └── favicon.svg
├── wrangler.jsonc
├── vite.config.ts
└── package.json
```

## Data Source
All content (bio, education, skills, projects, experience, achievements, contact links) was sourced directly from the user's resume (`my resume.pdf`) and personal "about me" notes — no placeholder/fabricated content.

## Contact Form Behavior
The form performs full client-side validation (required fields, email format, minimum lengths, live character counter for the message field, inline error messages). On successful validation it opens the visitor's default email client via a `mailto:` link pre-filled with their message (no backend/email API is wired up — there's no server-side email delivery yet). If you want real form-to-inbox delivery without opening the visitor's mail client, that would need a Cloudflare Worker route + a third-party email API (e.g. Resend/SendGrid) with a securely stored API key — let me know if you'd like that added.

## Not Yet Implemented
- Backend email delivery for the contact form (currently mailto: fallback only)
- Project screenshots/images on project cards (currently text + tag based, per the original design)
- Blog / additional content pages

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: See deployment step in project history
- **Last Updated**: 2026-07-25
