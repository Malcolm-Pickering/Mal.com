const categories = {
  "exoteric-philosophy-club": {
    title: "Exoteric Philosophy Club",
    kicker: "public notes for serious ideas",
    color: "philosophy",
    icon: "book"
  },
  "my-jeep-tj": {
    title: "My Jeep TJ",
    kicker: "repairs, trail notes, and stubborn little wins",
    color: "jeep",
    icon: "key"
  },
  "japanese-corner": {
    title: "Japanese Corner",
    kicker: "language study, culture notes, and learning logs",
    color: "japanese",
    icon: "kana"
  },
  "weber-brewery": {
    title: "Weber Brewery",
    kicker: "recipes, brew days, and basement lab reports",
    color: "brewery",
    icon: "beer"
  }
};

const posts = [
  {
    slug: "welcome-to-mal-dot-com",
    title: "Welcome to Mal.com",
    date: "2026-04-25",
    category: "exoteric-philosophy-club",
    tags: ["site", "personal web", "manifesto"],
    excerpt: "A first post for a site that wants to feel handmade, durable, and slightly transmitted through a beige modem.",
    body: [
      "This is the first marker post for Mal.com: part blog, part personal archive, part low-stakes laboratory for ideas that deserve more than a social media caption.",
      "The home page mixes everything in reverse date order. Project pages narrow the signal, so philosophy, Jeep work, Japanese study, and Weber Brewery can each have their own little shelf."
    ]
  },
  {
    slug: "tj-maintenance-log-001",
    title: "TJ Maintenance Log 001",
    date: "2026-04-11",
    category: "my-jeep-tj",
    tags: ["jeep", "maintenance", "field notes"],
    excerpt: "A placeholder field note for repair logs, parts lists, trail lessons, and the strange joy of an older vehicle that talks back.",
    body: [
      "This page is ready for the first real Jeep entry: what broke, what got fixed, what part number mattered, and what you would do differently the next time around.",
      "Older vehicle notes are best when they are specific. Add symptoms, photos, torque specs, costs, and whether the fix survived a week of ordinary driving."
    ]
  },
  {
    slug: "japanese-study-week-one",
    title: "Japanese Study, Week One",
    date: "2026-03-30",
    category: "japanese-corner",
    tags: ["japanese", "study log", "language"],
    excerpt: "A starter post for vocabulary, grammar patterns, media notes, and the satisfying click of recognizing a sentence in the wild.",
    body: [
      "Japanese Corner can hold weekly study reflections, grammar questions, resources, and short notes about books, games, film, or conversation practice.",
      "The format is intentionally plain: write what you studied, what stuck, what fought back, and what you want future-you to remember."
    ]
  },
  {
    slug: "weber-brewery-pilot-batch",
    title: "Weber Brewery Pilot Batch",
    date: "2026-02-18",
    category: "weber-brewery",
    tags: ["brewery", "recipe", "log"],
    excerpt: "A first brewing log template for recipes, temperatures, timings, tasting notes, and whatever the hydrometer has to say.",
    body: [
      "A brewing post can be more than a recipe. Record the goal, the grain bill, hop schedule, yeast, temperatures, volume, gravity, and tasting notes.",
      "Then write the honest part: what you would repeat, what you would change, and whether the batch matched the idea in your head."
    ]
  },
  {
    slug: "what-exoteric-means-here",
    title: "What Exoteric Means Here",
    date: "2026-01-06",
    category: "exoteric-philosophy-club",
    excerpt: "A short manifesto placeholder for public philosophy: clear enough to share, interesting enough to revisit.",
    body: [
      "The Exoteric Philosophy Club page is for ideas that can stand in daylight. Not simplified into mush, but written as if another person might actually join the conversation.",
      "Use it for reading notes, arguments in progress, questions, and essays that become clearer because they have to leave the notebook."
    ]
  }
];
