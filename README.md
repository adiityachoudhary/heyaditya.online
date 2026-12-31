# Aditya Choudhary

**Web Developer · Performance Marketer**

Personal portfolio: **[heyaditya.online](https://heyaditya.online/)**

I work across web development and digital marketing, combining website development, user experience, analytics, and online growth. This portfolio brings together my background, skills, selected projects, and interactive web experiments.

[Website](https://heyaditya.online/) · [GitHub](https://github.com/adiityachoudhary) · [LinkedIn](https://www.linkedin.com/in/adiityachoudhary/) · [Email](mailto:caditya965@gmail.com)

---

## About

This repository contains the source code for my personal portfolio. It introduces my work and experience, presents selected development and analytics projects, and includes interactive sections and browser-based utilities.

The website includes:

- **Hero:** introduction, calls to action, and an interactive tile wall.
- **Work:** featured projects, descriptions, technology tags, and project links.
- **Growth:** an interactive customer-journey diagnostic covering Search, Page, Enquiry, and Customer stages.
- **About:** professional journey, education, and certification.
- **Toolkit:** development, analytics, and marketing skills.
- **Contact:** enquiry options that help visitors prepare a message.

## Skills and tools

**Web development:** HTML, CSS, JavaScript, Bootstrap, responsive UI development, UI/UX fundamentals.

**Programming:** C, C++, Java, Python, Data Structures and Algorithms.

**Data and analytics:** SQL, Tableau, Power BI, Excel, data analytics.

**Tools:** Git, GitHub, Visual Studio Code.

## Projects

| Project | What it does | Technologies / link |
|---|---|---|
| Water Delivery E-Commerce | Online shop concept with product options, cart quantity controls, and checkout flow. | HTML, CSS, JavaScript · [Demo](https://adiityachoudhary.github.io/Ecommerce_Website/) |
| Data Analytics Dashboards | Dashboards exploring sales trends and customer patterns. | Tableau, Power BI, Excel · [GitHub](https://github.com/adiityachoudhary/data_analytics) |
| Farm Management System | Database-backed management of crop, labour, and inventory records. | PHP, MySQL |
| Airline Reservation System | Desktop reservation application with a graphical interface. | Java, AWT, Swing |
| Chessboard | Browser chessboard with move highlighting and game-state handling. | HTML, CSS, JavaScript · [Open](https://heyaditya.online/chess.html) |
| Sliding Puzzle | Picture puzzle with solvable shuffles, move count, and timer. | HTML, CSS, JavaScript · [Play](https://heyaditya.online/puzzle/puzzle.html) |
| Word Counter | Live word, character, and reading-time utility. | HTML, CSS, JavaScript · [Open](https://heyaditya.online/word_counter/index.html) |
| To-Do List | Task manager with saved tasks and filters. | HTML, CSS, JavaScript · [Open](https://heyaditya.online/todo/index.html) |
| PAC-MAN | Standalone browser game based on an open-source project. | HTML, CSS, JavaScript · [Play](https://heyaditya.online/pacman.html) |

## Technology and architecture

The portfolio is a static website built with:

- HTML, CSS, and JavaScript ES modules.
- Node.js for content generation and validation.
- Matter.js, included locally, for interactive physics.
- Mona Sans, included locally, for typography.
- GitHub Actions and GitHub Pages for deployment.

There is no front-end framework or npm dependency installation required by the current build.

## Repository structure

```text
.
├── .github/workflows/deploy.yml
├── assets/
│   ├── css/                 # Base, section, tile and design-token styles
│   ├── fonts/               # Mona Sans and font licence
│   ├── img/                 # Profile and social preview images
│   ├── js/                  # Website interactions
│   └── vendor/              # Local Matter.js library
├── content/
│   ├── site.js              # Profile, navigation, about and contact content
│   ├── projects.js          # Featured project information
│   └── growth.js            # Growth section content and scenarios
├── src/
│   ├── art.mjs              # Project and tile illustrations
│   ├── template.mjs         # Main page template
│   └── Aditya Choudhary resume.pdf
├── puzzle/
├── todo/
├── word_counter/
├── Resume.html
├── contact.html
├── chess.html
├── pacman.html
├── index.html               # Generated homepage
├── sitemap.xml              # Generated sitemap
├── build.mjs                # Build and validation script
├── package.json
└── README.md
```

## Run locally

**Requirements:** Node.js 18 or newer and a modern browser.

```bash
git clone https://github.com/adiityachoudhary/portfolio.git
cd portfolio
node build.mjs
```

Or run the build through the npm script:

```bash
npm run build
```

Open `index.html` in a browser, or use the Visual Studio Code Live Server extension to preview the site locally.

The build script generates `index.html` and `sitemap.xml`, and validates project data, links, illustrations, colour tokens, growth scenarios, and the configured resume file.

## Update content

Most portfolio content is maintained separately from the generated page:

| Update | File |
|---|---|
| Name, role, contact details, social links, hero and about content | `content/site.js` |
| Featured projects, descriptions, technologies and links | `content/projects.js` |
| Growth diagnostic content and scenarios | `content/growth.js` |
| Colours and design tokens | `assets/css/tokens.css` |
| Main layout and page markup | `src/template.mjs` |
| Illustrations | `src/art.mjs` |
| Interactions | `assets/js/` |
| Resume PDF | `src/Aditya Choudhary resume.pdf` |

After editing content or template files, run `node build.mjs` again. Avoid editing generated `index.html` directly because the next build overwrites it.

## Deployment

The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`. It runs on pushes to `main` or manual dispatch, builds the site with Node.js 22, and deploys the generated files to GitHub Pages.

For GitHub Pages, set the repository's **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.

**Canonical domain:** The supplied `content/site.js` currently sets the site URL to `https://adiityachoudhary.github.io/portfolio/`, while the public portfolio is `https://heyaditya.online/`. If the custom domain is the canonical address, update `site.url` in `content/site.js` to `https://heyaditya.online/`, rebuild, and deploy. Confirm the custom-domain and DNS settings before changing hosting configuration.

## Credits and licensing

- **Mona Sans:** font by GitHub; see `assets/fonts/LICENSE.txt`.
- **Matter.js:** locally included third-party library; retain its licence and copyright notices.
- **PAC-MAN:** based on the open-source game by Dale Harvey.

No repository-wide licence file was present in the supplied project archive. Unless a licence is added, original portfolio code and assets should be treated as all rights reserved. Third-party components remain under their respective licences.

## Contact

**Aditya Choudhary**

- Website: [heyaditya.online](https://heyaditya.online/)
- Email: [caditya965@gmail.com](mailto:caditya965@gmail.com)
- Phone: [+91 75430 30142](tel:+917543030142)
- GitHub: [adiityachoudhary](https://github.com/adiityachoudhary)
- LinkedIn: [adiityachoudhary](https://www.linkedin.com/in/adiityachoudhary/)
- Instagram: [adiityachoudhary](https://www.instagram.com/adiityachoudhary/)
- X: [@adiityachoudhry](https://twitter.com/adiityachoudhry)
