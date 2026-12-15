# Portfolio Version 2 Roadmap

## Architecture

Portfolio Version 2 will keep the existing HTML/CSS/JS foundation and evolve it incrementally.

Target structure:

1. Personal Brand
2. Hero
3. About / Career Story
4. Technical Skills
5. Experience
6. Education
7. AI/ML Projects
8. Engineering Architecture
9. MLOps / Cloud
10. Technical Notes / Blog
11. GitHub
12. Contact

Positioning:

- Primary: Senior Data Scientist / AI-ML Engineer
- Supporting: Software Engineering / MLOps / Cloud / Full Stack Engineering

This roadmap must stay grounded in the existing resume/profile/source material. If a claim is not explicitly supported, it should not be added.

## Content Separation Plan

Version 2 will move page copy out of `index.html` and into content files so the presentation layer and source content can evolve independently.

These files are the official content sources for future UI prompts and should not be duplicated in page markup.

Planned content sources:

- `content/profile-content.md`
- `content/experience-content.md`
- `content/skills-content.md`
- `content/education-content.md`
- `content/projects-content.md`
- `content/contact-content.md`

These files are placeholders for now and will later hold the actual content used by the site.

The UI should consume these sources rather than recreating content in multiple templates.

## Content Rules

1. Never invent employment achievements.
2. Never invent project metrics.
3. Never claim a technology was used professionally unless supported.
4. Clearly distinguish professional, academic and personal projects.
5. Do not expose date of birth.
6. Do not expose residential address.
7. Do not expose unnecessary personal information.
8. Use professional email only.
9. Use real GitHub and LinkedIn URLs.
10. Keep resume and website information consistent.
11. Prefer evidence-based project descriptions.
12. Explain technical problems, solutions and outcomes.
13. Do not use generic AI buzzwords without technical explanation.

## Planned Section Mapping

- Personal Brand: name, role, and positioning statement.
- Hero: concise landing statement with a professional summary.
- About / Career Story: career narrative with evidence-based highlights.
- Technical Skills: grouped by stack and capability, not by inflated percentages.
- Experience: role history with outcomes and scope.
- Education: degree history and relevant academic context.
- AI/ML Projects: only supported AI/ML work, clearly labeled by source.
- Engineering Architecture: systems, implementation choices, and tradeoffs.
- MLOps / Cloud: deployment, infrastructure, automation, and operational work.
- Technical Notes / Blog: short technical writing or project notes.
- GitHub: curated repository links.
- Contact: professional contact details and resume access.

## Migration Rules

- Keep the current site working while content is refactored.
- Preserve the existing navigation until the Version 2 information architecture is ready.
- Do not remove legacy sections until their replacement content is verified.
- Prefer evidence over marketing language.
- Separate personal, academic, and professional material at the content layer before redesigning the UI.
