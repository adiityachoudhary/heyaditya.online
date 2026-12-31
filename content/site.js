/* ------------------------------------------------------------------
   SITE CONTENT: name, links, headings, the tile wall, about, contact.
   Edit the text between the quotes, save, then run:  node build.mjs
   ------------------------------------------------------------------ */

export const site = {
  url: "https://adiityachoudhary.github.io/portfolio/",
  name: "Aditya Choudhary",
  brand: "aditya",
  title: "Aditya Choudhary | Web Developer and Performance Marketer, Patna",
  description:
    "Aditya Choudhary builds fast, responsive websites and runs the search and performance marketing that brings the right people to them. Based in Patna, India.",
  email: "adiitya.tech@gmail.com",
  /* Contact form: paste your Web3Forms access key between the quotes, then run  node build.mjs
     Messages go to the address the key was created with. The key is meant to be public. */
  web3formsKey: "",
  location: "Patna, India",
  resume: "src/Aditya Choudhary resume.pdf",
  social: [
    { label: "GitHub", url: "https://github.com/adiityachoudhary" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/adiityachoudhary/" },
    { label: "Instagram", url: "https://www.instagram.com/adiityachoudhary/" },
    { label: "X", url: "https://twitter.com/adiityachoudhry" },
  ],
};

export const nav = [
  { label: "Work", to: "#work" },
  { label: "Growth", to: "#growth" },
  { label: "About", to: "#about" },
  { label: "Contact", to: "#contact" },
];

export const hero = {
  lines: ["Aditya", "Choudhary"], // each line becomes stretchy lettering
  role: "Web developer and performance marketer",
  lead: "I build the website, then work on who finds it, why they stay, and what makes them get in touch.",
  primary: { label: "See the work", to: "#work" },
  secondary: { label: "Find your growth leak", to: "#growth" },
};

/* The 3D wall in the first screen. Twelve tiles look best (4 across, 3 down).
   art:   any name from src/art.mjs
   color: cobalt, lilac, sun, mint, pine, coral or glass
   to:    a section (#work), a project (project:farm), or any page address  */
export const wall = [
  { title: "Aditya", art: "photo", color: "sky", to: "#about" },
  { title: "Interfaces", art: "browser", color: "glass", to: "#work" },
  { title: "Get found", art: "search", color: "sun", to: "#growth" },
  { title: "Shop", art: "bottle", color: "lilac", to: "project:shop" },
  { title: "Dashboards", art: "chart", color: "cobalt", to: "project:dashboards" },
  { title: "Farm", art: "farm", color: "mint", to: "project:farm" },
  { title: "Chess", art: "chess", color: "pine", to: "project:chess" },
  { title: "Flights", art: "flight", color: "glass", to: "project:airline" },
  { title: "Puzzle", art: "puzzle", color: "coral", to: "project:puzzle" },
  { title: "Words", art: "words", color: "glass", to: "project:words" },
  { title: "To-do", art: "todo", color: "lilac", to: "project:todo" },
  { title: "Say hello", art: "letter", color: "sun", to: "#contact" },
];

export const work = {
  title: "Things I have built",
  intro: "Pick a tile to open it. Four of them run right here in your browser.",
};

export const about = {
  title: "Code first, then the whole journey",
  text: [
    "I started with computer science in Patna and stayed for the craft of the front end: layouts that hold up on any screen, interactions that feel obvious, code the next person can read.",
    "Along the way I ran social campaigns for a national non-profit and trained in digital marketing. That changed how I build. A page is only finished when the right person can find it, understand it and act on it, so I take care of both sides.",
  ],
  photoAlt: "Aditya Choudhary outdoors in a black T-shirt and sunglasses, with a backpack",
};

/* Newest first. Add a line to add a stop on the timeline. */
export const journey = [
  { when: "2023 to now", what: "Front-end development", where: "Mania Group of Technology, Patna", note: "Responsive interfaces in HTML, CSS, JavaScript and Bootstrap, from first layout to launch.", color: "sun" },
  { when: "2025", what: "Data analytics job simulation", where: "Deloitte Australia, on Forage", note: "Built a Tableau dashboard and used Excel to classify data and draw business conclusions.", color: "cobalt" },
  { when: "2022 to 2024", what: "Master of Computer Applications", where: "L. N. Mishra Institute, Patna", note: "Web development, databases and software design.", color: "mint" },
  { when: "2021 to 2022", what: "Software development", where: "Tequed Labs, Bangalore (remote)", note: "Java and SQL work inside a team building software products.", color: "lilac" },
  { when: "2020 to 2021", what: "Social media team", where: "ActionAid India", note: "Campaigns that raised awareness and funds during the COVID-19 pandemic.", color: "coral" },
  { when: "2018 to 2021", what: "Bachelor of Computer Applications", where: "L. N. Mishra Institute, Patna", note: "Where the programming started.", color: "mint" },
];

export const certificate = {
  text: "Digital marketing certification, Google Digital Unlocked with The Open University",
  url: "https://drive.google.com/file/d/1x34PD1Bf6ZKPM5rE8oxNyrR-QE6elCgj/view?usp=sharing",
};

export const toolkit = {
  title: "The toolkit. Go on, throw it around",
  items: [
    { label: "HTML", color: "coral" }, { label: "CSS", color: "cobalt" }, { label: "JavaScript", color: "sun" },
    { label: "Bootstrap", color: "lilac" }, { label: "Tailwind CSS", color: "mint" }, { label: "PHP", color: "lilac" },
    { label: "SQL", color: "pine" }, { label: "C++", color: "cobalt" }, { label: "Python", color: "sun" },
    { label: "Java", color: "coral" }, { label: "Git", color: "coral" }, { label: "Tableau", color: "cobalt" },
    { label: "Power BI", color: "sun" }, { label: "Search", color: "mint" }, { label: "Paid media", color: "coral" },
    { label: "Analytics", color: "lilac" },
  ],
};

export const contact = {
  title: "Tell me what you need",
  intro: "Choose what fits, leave your email, and your message comes straight to my inbox.",
  needs: [
    { label: "A new website", line: "I need a new website." },
    { label: "A redesign", line: "I have a website that needs a redesign." },
    { label: "More of the right visitors", line: "I want more of the right people to find us." },
    { label: "Better enquiries", line: "We get visitors, but not enough good enquiries." },
    { label: "Someone for the team", line: "I have a role I would like to talk to you about." },
  ],
};
