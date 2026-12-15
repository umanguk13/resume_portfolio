# Umang Kothari | Senior Data Scientist & AI/ML Engineer

[Visit the portfolio](https://umanguk13.github.io/resume_portfolio/)

My portfolio covers my work in software engineering and applied machine learning, from building full-stack applications to detecting anomalies in industrial sensor data.

The site includes About, Skills, Experience, Projects, Education, Awards and Contact. The V3 release is intended to include a downloadable PDF résumé on the homepage.

## Projects

- **CarbonEdge** covers my contributions to the team's software for carbon capture, utilization and storage operations and my work on anomaly detection.
- **Earlier projects** include Allied Packaging, Evey, TrustTags, Savvy Dating App and Avior. I worked as Lead Developer and Team Lead on all five.
- **PantryLoop** is a hackathon concept connecting surplus food donors with NGOs and delivery partners.
- **Liforyn AI** is a hackathon prototype for organizing documents, warranties, claims and everyday obligations.

## Site structure

The site uses static HTML, CSS and JavaScript for GitHub Pages. No build step is required.

- `index.html` and `carbonedge-case-study.html` contain the portfolio and case study.
- `blog.html` and `blog-details.html` support older links. `404.html` helps visitors return to the portfolio.
- `css/portfolio.css` and `js/navigation.js` handle layout and navigation.
- `images/` contains the portrait and share card. The site icons and `sitemap.xml` sit at the project root. The V3 résumé belongs in `assets/resume/`.

## Local preview

Use a separate, reviewed preview directory containing only a `resume_portfolio/` folder with the approved site files. Check the file list against the release allowlist and exclude symlinks. Never serve the repository or its parent directory.

From that isolated preview directory, run the following command with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory .
```

Open `http://127.0.0.1:8000/resume_portfolio/` and press Ctrl+C to stop the server.

## Maintaining project content

Keep `content/projects-content.md` and the rendered project cards in sync. Follow `docs/PROJECT-CONTENT-GUIDE.md` and include only verified projects cleared for public display. Keep editorial Markdown outside the website artifact.
