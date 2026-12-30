// Everything you need to fill in lives here.
// Text inside [square brackets] shows on the page as a marked placeholder.

const CONTENT = {
  email: "michaeldarren18@gmail.com",
  links: [
    { label: "GitHub", url: "https://github.com/michaeldarren-it" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/michael-darren-sutawijaya-07a7572b5/" },
  ],

  story: [
    "I’m a full-stack web developer based in Bali. I studied AI at Petra Christian University from 2021 to 2026. I now work as [your role] at [your company] and take on freelance projects alongside it.",
    "I build systems for daily work, from stock and checkout for a shop to match scheduling for a badminton club. I take that seriously. I learn how the work is done before I write code, I check the details, and I finish what I commit to. I work independently and take responsibility for the result.",
  ],
  facts: [
    { label: "Based in", value: "Bali, Indonesia" },
    { label: "Studied", value: "AI at Petra Christian University, 2021 to 2026" },
    { label: "Working on", value: "[Your job], plus freelance websites" },
    { label: "Interests", value: "Game development and personal projects" },
  ],

  journeyIntro: "From playing games to building software for real shops and clubs.",
  steps: [
    { when: "Before 2021", what: "Played games, liked being on the PC, and chose IT because of it" },
    { when: "2021", what: "Started at Petra Christian University" },
    { when: "2025", what: "Began Toko Trijaya, a shop system, as my thesis project" },
    { when: "2026", what: "Built the badminton club system and finished university" },
    { when: "Now", what: "Working as [your role], with freelance projects in my spare time" },
  ],

  gameTools: "[engine and language]",
  aiFocus: "Hate speech detection on Instagram, with [model and tools]",

  layers: ["Server", "Database", "Interface", "Offline"],
  skills: [
    { name: "Laravel", covers: ["Server", "Database", "Interface"] },
    { name: "PHP", covers: ["Server"] },
    { name: "MySQL", covers: ["Database"] },
    { name: "JavaScript", covers: ["Interface", "Offline"] },
    { name: "Bootstrap 5", covers: ["Interface"] },
    { name: "PWA", covers: ["Interface", "Offline"] },
  ],

  // type is "web", "game" or "ai". image is optional, for example "img/shop.webp".
  // Leave live or code empty to hide that button.
  projects: [
    { type: "web", title: "Toko Trijaya", summary: "Stock and checkout system for a garment accessories shop", year: "2025", stack: "Laravel, MySQL, PWA", problem: "Small shops that track stock and sales by hand end up with wrong counts and no clear view of their cash.", built: "Checkout, stock by type, color and unit, purchases and returns, refunds, daily and monthly reports, and WhatsApp notifications. It installs on a phone as an app.", learned: "[The hardest part and how you solved it]", image: "", live: "", code: "https://github.com/Heghkerr/toko_trijaya" },
    { type: "game", title: "Space shooter", summary: "[What the player does, in one line]", year: "[Year]", stack: "[Engine]", problem: "[The idea you wanted to test]", built: "[Mechanics, art, sound: which parts were yours]", learned: "[The hardest part and how you solved it]", image: "", live: "", code: "" },
    { type: "web", title: "Badminton club admin", summary: "Arranges fair matches and tracks who has played and paid", year: "2026", stack: "Laravel, MySQL", problem: "Running a session by hand means some people play too often, others wait, and payments get lost.", built: "Player suggestions for each match, play counts per session, member and visitor fees, and income tracking.", learned: "[The hardest part and how you solved it]", image: "", live: "", code: "https://github.com/Heghkerr/badminton-admin" },
    { type: "ai", title: "Hate speech detection", summary: "Finds hate speech on Instagram", year: "[Year]", stack: "[Model and tools]", problem: "[Why you chose this problem]", built: "[Data, model, result: which parts were yours]", learned: "[The hardest part and how you solved it]", image: "", live: "", code: "" },
    { type: "web", title: "[Next website]", summary: "[What it does and who uses it, in one line]", year: "[Year]", stack: "[Stack]", problem: "[What was not working before]", built: "[What you built and which parts were yours]", learned: "[The hardest part and how you solved it]", image: "", live: "", code: "" },
  ],
};
