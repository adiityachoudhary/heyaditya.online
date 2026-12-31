/* Turns /content into index.html and sitemap.xml.  Run:  node build.mjs
   No packages to install. Needs Node 18 or newer. */
import { writeFileSync, existsSync } from "node:fs";
import * as siteContent from "./content/site.js";
import { projects } from "./content/projects.js";
import { growth, symptoms } from "./content/growth.js";
import { art } from "./src/art.mjs";
import { page } from "./src/template.mjs";

const colors = ["cobalt", "lilac", "sun", "mint", "pine", "coral", "glass", "sky"];
const problems = [];
const check = (ok, message) => ok || problems.push(message);

const ids = projects.map((p) => p.id);
for (const p of projects) {
  const who = `Project "${p.title || p.id || "without a title"}"`;
  for (const key of ["id", "title", "type", "art", "color", "summary", "detail"]) check(p[key], `${who} is missing "${key}".`);
  for (const key of ["points", "stack", "links"]) check(Array.isArray(p[key]), `${who} needs a "${key}" list, even an empty one: ${key}: [].`);
  check(/^[a-z0-9-]+$/.test(p.id || ""), `${who}: the id can only use small letters, numbers and hyphens.`);
  check(ids.filter((id) => id === p.id).length === 1, `${who}: the id "${p.id}" is used twice.`);
  for (const l of p.links || []) check(/^https?:/.test(l.url) || existsSync(l.url), `${who} links to "${l.url}", which is not in this folder.`);
}
for (const t of siteContent.wall) if (t.to.startsWith("project:")) check(ids.includes(t.to.slice(8)), `Wall tile "${t.title}" points to a project that does not exist: ${t.to}.`);
for (const t of [...siteContent.wall, ...projects]) {
  check(art[t.art], `"${t.title}" uses art "${t.art}". Choose one of: ${Object.keys(art).join(", ")}.`);
  check(colors.includes(t.color), `"${t.title}" uses color "${t.color}". Choose one of: ${colors.join(", ")}.`);
}
for (const s of symptoms) check([0, 1, 2, 3].includes(s.leak), `Growth symptom "${s.say}" needs leak: 0, 1, 2 or 3.`);
check(existsSync(siteContent.site.resume), `The resume file "${siteContent.site.resume}" is missing.`);

const formKey = siteContent.site.web3formsKey;
check(!formKey || /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(formKey), "web3formsKey in content/site.js does not look like a Web3Forms access key.");
if (!formKey) console.warn("Note: web3formsKey in content/site.js is empty, so the contact form cannot send yet.");

if (problems.length) {
  console.error("\nNothing was changed. Please fix:\n" + problems.map((p) => "  - " + p).join("\n") + "\n");
  process.exit(1);
}

writeFileSync("index.html", page({ ...siteContent, projects, growth, symptoms }));

const local = projects.flatMap((p) => p.links.map((l) => l.url)).filter((u) => !/^https?:/.test(u));
const urls = ["", ...local, siteContent.site.resume].map((u) => siteContent.site.url + encodeURI(u));
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);

console.log(`Done. index.html built with ${projects.length} projects, ${siteContent.wall.length} tiles and ${symptoms.length} growth scenarios.`);
