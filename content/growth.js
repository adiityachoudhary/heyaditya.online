/* ------------------------------------------------------------------
   GROWTH: the interactive "where is it leaking" section.
   leak: which stage loses people. 0 Search, 1 Page, 2 Enquiry, 3 Customer
   ------------------------------------------------------------------ */

export const growth = {
  title: "Where are you losing people?",
  intro: "Most growth problems are a leak at one point in the journey. Pick the one that sounds like you and see where I would look first.",
  stages: ["Search", "Page", "Enquiry", "Customer"],
  caption: "An illustration of how I read a customer journey, not client data.",
  fix: "Seal the leak",
  unfix: "Open it again",
  cta: "This sounds like us",
  closing: "Hosting, speed and tracking are part of the build. One person sees the whole path, so nothing falls between the developer and the marketer.",
};

export const symptoms = [
  {
    id: "invisible",
    say: "Nobody finds us",
    leak: 0,
    look: "Which searches already show the site, even on page four. Impressions reveal what Google thinks you are about, and that is often not what you sell.",
    cause: "One page is trying to rank for everything, or the website and the business profile tell two different stories.",
    move: "One page for each real intent, internal links that show which page matters, and matching details everywhere the business appears.",
  },
  {
    id: "bounce",
    say: "Traffic is up, enquiries are not",
    leak: 1,
    look: "Landing pages split by search intent and by device, never the site-wide average. The leak is usually two or three pages on mobile.",
    cause: "The page answers a different question from the one that earned the click.",
    move: "Rewrite the first screen around that question, ask for one action, and take out whatever slows it down.",
  },
  {
    id: "rented",
    say: "Leads stop when the ads stop",
    leak: 0,
    look: "The search terms people really typed, next to what the site ranks for without paying. The gap between those lists is the plan.",
    cause: "Every visit is rented. Paid clicks prove which searches convert, but nobody builds the pages that would earn them.",
    move: "Let the ad data choose the content. Build pages for proven terms, then shift budget to the searches you cannot win yet.",
  },
  {
    id: "junk",
    say: "Plenty of leads, few are serious",
    leak: 2,
    look: "What the ad account counts as a conversion. If every form fill scores the same, the bidding will chase the easiest ones.",
    cause: "The platform is doing what it was told: finding more people who fill in forms, not more people who buy.",
    move: "Feed qualified leads back as the signal, add one question that filters, and shorten the time to the first reply.",
  },
  {
    id: "posting",
    say: "We post a lot, nothing happens",
    leak: 1,
    look: "Saves, profile visits and searches for the brand name. Likes tell you a post was seen, not that it did anything.",
    cause: "Content is filling a calendar instead of answering what customers ask before they buy.",
    move: "Turn real sales questions into a short series, and give each one a page that finishes the answer.",
  },
];
