// Everything you need to fill in lives here.
// Anything that still has [square brackets] in it stays hidden on the page until you replace them.

const CONTENT = {
  email: "michaeldarren18@gmail.com",
  links: [
    { label: "GitHub", url: "https://github.com/michaeldarren-it" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/michael-darren-sutawijaya-07a7572b5/" },
  ],

  story: [
    "I’m a full-stack web developer based in Bali. I studied AI at Petra Christian University from 2021 to 2026. I now work independently: I maintain the websites I built for small businesses and take on freelance projects.",
    "AI is the field that interests me most, and it is what I studied. During my university years, I made a plant disease detection project at a plantation. In my internship, I built face recognition for attendance and a passport reader using OCR. I also love playing games, and that hobby is why I enjoy making them.",
    "I build systems for daily work, from stock and checkout for a shop to match scheduling for a badminton club. I take that seriously. I learn how the work is done before I write code, I check the details, and I finish what I commit to. I have my own team, and I can also handle a project on my own. Either way, I take responsibility for the result.",
  ],
  facts: [
    { label: "Based in", value: "Bali, Indonesia" },
    { label: "Studied", value: "AI at Petra Christian University, 2021 to 2026" },
    { label: "Working on", value: "Websites for small businesses, and freelance projects" },
    { label: "Interests", value: "AI, game development and personal projects" },
  ],

  journeyIntro: "From my first lines of code to software for real shops and clubs.",
  steps: [
    { when: "2021", what: "Started at Petra Christian University and learned the basics of coding" },
    { when: "2022", what: "Built up my skills by coding small programs" },
    { when: "2023", what: "Taught school students to build basic websites with HTML and CSS" },
    { when: "2024", what: "Made a space shooter game, and Angry Birds characters with code and Blender" },
    { when: "2025", what: "Built Toko Trijaya for my thesis, and the badminton club admin" },
    { when: "2026, now", what: "Finished university. I maintain websites for small businesses and take on freelance projects" },
  ],

  gameTools: "[engine and language]",
  aiFocus: "Plant disease detection, face recognition, passport reading with OCR, and hate speech detection on Instagram",

  layers: ["Server", "Database", "Interface", "Offline"],
  skills: [
    { name: "Laravel", covers: ["Server", "Database", "Interface"] },
    { name: "PHP", covers: ["Server"] },
    { name: "MySQL", covers: ["Database"] },
    { name: "JavaScript", covers: ["Interface", "Offline"] },
    { name: "Bootstrap 5", covers: ["Interface"] },
    { name: "PWA", covers: ["Interface", "Offline"] },
  ],

  // type is "web", "game" or "ai". image is optional: a 1440 by 900 screenshot, for example "img/shop.webp".
  // scene is optional too: a 1920 by 1080 picture that fills the whole card, calm and dark on the left where the text goes.
  // color is optional: one plain color from the app itself, in place of the contour map.
  // Leave live or code empty to hide that button.
  projects: [
    { type: "game", title: "The Garuda’s Oath", summary: "A boss fight at a Balinese temple, played in the browser", year: "2026", stack: "JavaScript, three.js, WebGL, Blender", problem: "Balinese stories rarely appear in action games. I wanted one where Garuda stays noble: he tests you, and yields when you prove worthy.", built: "A two-phase fight with ten attacks to read and dodge, story scenes, and 3D models of Garuda, the player and the temple. The music and sounds are made by code while you play. It needs a computer with a keyboard and mouse.", learned: "Through developing this Soulslike boss fight, I learned how to integrate various game development elements, including character movement, camera systems, combat mechanics, enemy AI, animation, and environmental design into a cohesive gameplay experience. I also gained a deeper understanding of how timing, player feedback, lighting, and sound design work together to create an immersive and challenging boss encounter.", image: "img/garudas-oath.webp", scene: "img/garudas-oath-scene.webp", live: "garudas-oath/", code: "" },
    { type: "game", title: "The Celestial Judge", summary: "An anime boss fight with two characters, played in the browser", year: "2027", stack: "JavaScript, three.js, WebGL, Blender", problem: "I love the combat in anime action games. I wanted to see how much of that feeling fits in a browser, with characters of my own.", built: "A two-phase fight against a fallen arbiter of light. You change between Kuro, who fights with two swords, and Hikaru, a mage who shields and heals. Elements change the damage, and relics and weapon levels carry over between fights. It needs a computer with a keyboard and mouse.", learned: "Building a second boss fight taught me how to design two characters who need each other. Kuro deals the damage, while Hikaru shields, heals and attacks from a distance, so changing between them had to feel quick and useful. I also learned how an elemental system affects balance: one bonus can make a fight too easy, so I adjusted the boss’s health and damage and tested them again at a low level. Working on the anime look showed me how cel shading, clear attack warnings and a readable screen help players understand a fast fight.", image: "img/celestial-judge.webp", scene: "img/celestial-judge-scene.webp", live: "celestial-judge/", code: "" },
    { type: "web", title: "Toko Trijaya", summary: "Stock and checkout system for a garment accessories shop", year: "2025", stack: "Laravel, MySQL, PWA", problem: "Small shops that track stock and sales by hand end up with wrong counts and no clear view of their cash.", built: "Checkout, stock by type, color and unit, purchases and returns, refunds, daily and monthly reports, and WhatsApp notifications. It installs on a phone as an app.", learned: "[The hardest part and how you solved it]", image: "img/toko-trijaya.webp", color: "#182447", live: "", code: "https://github.com/michaeldarren-it/toko_trijaya" },
    { type: "web", title: "Badminton club admin", summary: "Arranges fair matches and tracks who has played and paid", year: "2025", stack: "Laravel, MySQL, Tailwind CSS, PWA", problem: "Running a session by hand means some people play too often, others wait, and payments get lost.", built: "Match suggestions that put players with the fewest games on court first and balance the teams by grade. It also keeps play counts, member and visitor fees, and income. It runs online and opens on any phone.", learned: "[The hardest part and how you solved it]", image: "img/badminton-admin.webp", color: "#0f6a5b", live: "", code: "https://github.com/michaeldarren-it/badminton-admin" },
    { type: "game", title: "Space shooter", summary: "A space shooter game I made at university", year: "2024", stack: "[Engine]", problem: "[The idea you wanted to test]", built: "[Mechanics, art, sound: which parts were yours]", learned: "[The hardest part and how you solved it]", image: "", live: "", code: "" },
    { type: "web", title: "[Next website]", summary: "[What it does and who uses it, in one line]", year: "[Year]", stack: "[Stack]", problem: "[What was not working before]", built: "[What you built and which parts were yours]", learned: "[The hardest part and how you solved it]", image: "", live: "", code: "" },
  ],
};
