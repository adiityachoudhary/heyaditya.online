# Aditya Choudhary: portfolio

A fast static site with no framework and nothing to install. Open `index.html` to view it.

## Change something

| I want to change | Open this file |
| --- | --- |
| Name, links, headings, hero tiles, about, timeline, skills, contact options | `content/site.js` |
| Projects | `content/projects.js` |
| The growth section and its advice | `content/growth.js` |
| Colours, glass strength, corner radius, font | `assets/css/tokens.css` |
| Illustrations | `src/art.mjs` |
| Photo | replace `assets/img/aditya.webp` (880 x 1100) and `assets/img/aditya-small.webp` (370 x 450) |
| Contact form | `web3formsKey` in `content/site.js` (free key from https://web3forms.com, created with the inbox that should receive messages) |
| Resume | replace the PDF in `src/`, or change its path in `content/site.js` |

After editing anything in `content/` or `src/`, rebuild the page:

```
node build.mjs
```

You need [Node](https://nodejs.org) 18 or newer. If something is missing or misspelled, the build says what to fix and leaves the live page alone. CSS and JavaScript edits need no build. Do not edit `index.html` by hand, because the next build replaces it.

## Add a project

Copy one block in `content/projects.js`, give it a new `id`, and rebuild. The card, its window, the filter button and the progress bars are made for you. To show it on the hero wall too, point a tile at it in `content/site.js` with `to: "project:your-id"`.

## Put it online

Copy these files over the existing `portfolio` repository and push to `main`. The old addresses still work: `Resume.html` and `contact.html` forward to the new sections.

- **Simplest:** keep GitHub Pages as it is (deploy from branch). Run the build before you push.
- **Edit straight on GitHub:** in Settings > Pages, set Source to GitHub Actions. From then on every saved edit is built and published for you.

## Folders

```
content/      all the words and lists
src/          page template, illustrations, resume PDF
assets/css/   tokens (design settings), base, tiles, sections, play
assets/js/    core, hero, work, growth, about, contact, chess
puzzle/ todo/ word_counter/ chess.html    apps that run in the browser
```

## Credits

Mona Sans by GitHub (SIL Open Font License). Matter.js by Liam Brummitt (MIT). `pacman.html` is based on the open-source game by Dale Harvey and is not listed as a project.
