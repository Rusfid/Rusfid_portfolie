# Project memory

## Product intent & audience

- Personal portfolio site generated from the provided GitHub repository; functions as an interactive online profile.
- Owner is an AI/ML engineer with background in marine-litter research and nutrition monitoring.
- Audience: recruiters, peers, and visitors who should find the profile engaging and easy to scan.

## Brand personality & voice

- Professional yet lively; content should be interesting to read rather than a plain resume dump.
- Tone balances technical credibility with playful motion/interactivity.

## Visual design & UX direction

- Color roles: **navy = page background**, **cream = content panels/screens**, **silver = accents, metadata, fine details**.
- Design language: dark editorial landing page with cream "website-inside-the-scene" panels and layered depth.
- Oversized editorial typography for strong visual hierarchy.
- Hero: portfolio content inside a floating cream "screen" panel on deep navy stage; animated abstract portrait, hover tilt, orbiting rings, mouse-following cursor orb, floating motion labels.
- One-page experience with anchored sections: hero, about, projects, education, skills, certificates, contact.
- Certificates section: animated 3D-style showcase of all five certifications from resume; each card has hover motion, issuer details, navy-and-cream presentation.
- Resume displayed as an interactive 3D document with tilt movement, orbiting accents, profile stamp, and download/open buttons — not just a plain link.
- Project visuals for NutriVision and Marine Litter Drift; stronger hierarchy for projects/education/skills/contact.
- Responsive layout with mobile navigation menu.
- Contact section uses direct email and phone links.
- `.bolt/prompt` contains global UI rules (JSX + Tailwind, Lucide icons, `@/` alias, production-quality design) — follow those, not restated here.

## Decisions, constraints & rationale

- Built as a single-page portfolio rather than multi-route app; suits a resume profile.
- Resume content extracted from an uploaded photo: AI/ML engineering focus, two highlighted projects (NutriVision, Marine Litter Drift), education, skills, five certifications.
- Certificates and resume integrated as 3D-animated elements to match the established motion system rather than introducing a new visual style.
- Redesign chosen to match user's reference image: dark navy gallery + cream panels + silver details.
- Vite + React stack; type checking and lint must pass.

## Open questions & assumptions

- Exact resume details were inferred from the photo; specifics (dates, institution names, contact info, certificate issuer names) may need verification against source.
- Navy/cream/silver exact hex values not pinned down; chosen to fit aesthetic.
- Resume download/open buttons may need a real file path or hosted PDF to function.
- No backend or form submission handling assumed; contact links are direct `mailto:`/`tel:`.
- Accessibility level for motion-heavy interactions not yet specified; consider `prefers-reduced-motion` support.