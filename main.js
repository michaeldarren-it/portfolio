const $ = (id) => document.getElementById(id);

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

// Unfinished content has [brackets] in it and stays off the page.
const ready = (str) => !str.includes("[");

/* Projects */

const PROJECTS = CONTENT.projects.filter((p) => ready(p.title));
const TYPES = { all: "All", web: "Web apps", game: "Game dev", ai: "AI" };

// Every cover is a contour map drawn from the project's position in the list. A screenshot sits on top of it.
// A game with a scene shows its own world instead, and an app with a color gets that plain color.
const PALETTES = ["blue", "coral", "gold", "rice"];
const palette = (project) => PALETTES[CONTENT.projects.indexOf(project) % PALETTES.length];

function cover(project, scene = project.scene) {
  if (scene) return el("div", { className: "contours scene" }, el("img", { src: scene, loading: "lazy", alt: `${project.title} gameplay` }));
  const seed = CONTENT.projects.indexOf(project) * 1.9 + 1;
  const cy = 200 + Math.cos(seed * 1.7) * 24;
  let rings = "";
  for (let k = 10; k > 0; k--) {
    let d = "";
    for (let a = 0; a < 144; a++) {
      const t = (a / 144) * Math.PI * 2;
      const rad = k * 36 * (1 + 0.2 * Math.sin(2 * t + seed) + 0.1 * Math.sin(3 * t + seed * 3 + k * 0.25) + 0.05 * Math.sin(5 * t + seed * 5));
      d += `${a ? "L" : "M"}${(575 + Math.cos(t) * rad * 1.25).toFixed(1)} ${(cy + Math.sin(t) * rad * 0.9).toFixed(1)}`;
    }
    rings += `<path class="ring" style="--lift:${10 - k};--mix:${Math.round(((10 - k) / 9) ** 2 * 100)}%" d="${d}Z"/>`;
  }
  const box = el("div", { className: "contours" });
  if (!project.color) box.innerHTML = `<svg viewBox="0 0 800 400" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${rings}</svg>`;
  if (project.image) box.append(el("img", { src: project.image, width: 1440, height: 900, loading: "lazy", alt: project.type === "game" ? `${project.title} gameplay` : `${project.title} screen with sample data` }));
  return box;
}

const details = (p) => [["Problem", p.problem], ["What I built", p.built], ["What I learned", p.learned], ["Stack", p.stack]]
  .filter(([, value]) => ready(value));

// The address keeps the open project and the filter, so both can be shared as links.
const slug = (p) => p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
function remember(key, value) {
  const url = new URL(location);
  if (value) url.searchParams.set(key, value);
  else url.searchParams.delete(key);
  history.replaceState(history.state, "", url);
}

function openProject(p) {
  remember("project", slug(p));
  $("detail-cover").className = `detail-cover ${palette(p)}`;
  $("detail-cover").style.setProperty("--low", p.color || "");
  $("detail-cover").replaceChildren(cover(p, p.scene && p.image));
  $("detail-meta").replaceChildren([TYPES[p.type], p.year].filter(ready).join(", "));
  $("detail-title").replaceChildren(p.title);
  $("detail-summary").replaceChildren(p.summary);
  $("detail-facts").replaceChildren(
    ...details(p).map(([k, v]) => el("div", {}, el("dt", { textContent: k }), el("dd", {}, v)))
  );
  $("detail-links").replaceChildren(
    ...[[p.type === "game" ? "Play it" : "Open the app", p.live, "btn primary"], ["View code", p.code, "btn"]]
      .filter(([, href]) => href)
      .map(([label, href, className]) => el("a", { href, className, textContent: label }))
  );
  $("detail").showModal();
  $("detail").scrollTop = 0;
}

function showProjects(type) {
  for (const b of $("filters").children) b.setAttribute("aria-pressed", b.value === type);
  $("cards").replaceChildren(
    ...PROJECTS.filter((p) => type === "all" || p.type === type).map((p, i) => {
      // With no details to show yet, the card is not a button.
      const more = details(p).length > 0;
      const open = more ? el("button", { type: "button", onclick: () => openProject(p) }, p.title) : p.title;
      const plus = more ? el("span", { className: "plus" }) : "";
      if (more) {
        open.setAttribute("aria-haspopup", "dialog");
        plus.setAttribute("aria-hidden", "true");
      }
      const card = el("article", { className: "card" },
        el("div", { className: `card-face ${palette(p)}` },
          cover(p),
          el("div", { className: "card-text" },
            el("p", { className: "meta" }, [TYPES[p.type], p.year, p.stack].filter(ready).join(", ")),
            el("h3", {}, open),
            el("p", {}, p.summary)),
          plus));
      card.style.setProperty("--i", i);
      card.firstChild.style.setProperty("--low", p.color || "");
      return card;
    })
  );
  dispatchEvent(new Event("layout"));
}

for (const [value, label] of Object.entries(TYPES)) {
  const count = PROJECTS.filter((p) => value === "all" || p.type === value).length;
  if (!count) continue;
  $("filters").append(el("button", {
    type: "button", value,
    onclick: () => { remember("show", value === "all" ? "" : value); showProjects(value); },
  }, label, el("span", { textContent: count })));
}
const asked = new URLSearchParams(location.search);
showProjects(PROJECTS.some((p) => p.type === asked.get("show")) ? asked.get("show") : "all");
const linked = PROJECTS.find((p) => slug(p) === asked.get("project") && details(p).length);
if (linked) openProject(linked);
$("detail").addEventListener("close", () => remember("project", ""));

// A click on the dialog element itself is a click on the backdrop.
$("detail").addEventListener("click", (e) => { if (e.target === $("detail")) $("detail").close(); });

/* About, skills, journey, contact */

$("story").append(...CONTENT.story.map((s) => el("p", {}, s)));
$("facts").append(...CONTENT.facts.map((f) =>
  el("div", {}, el("dt", { textContent: f.label }), el("dd", {}, f.value))));

for (const node of document.querySelectorAll("[data-text]")) {
  const value = CONTENT[node.dataset.text];
  if (ready(value)) node.append(value);
  else node.parentElement.remove();
}

$("matrix").tHead.append(el("tr", {},
  el("th", { scope: "col" }, el("span", { className: "sr", textContent: "Skill" })),
  ...CONTENT.layers.map((l) => el("th", { scope: "col", textContent: l }))));
$("matrix").tBodies[0].append(...CONTENT.skills.map((s) => el("tr", {},
  el("th", { scope: "row", textContent: s.name }),
  ...CONTENT.layers.map((l) => {
    const yes = s.covers.includes(l);
    return el("td", {}, el("span", { className: yes ? "plot yes" : "plot" }), el("span", { className: "sr", textContent: yes ? "Yes" : "No" }));
  }))));

$("steps").append(...CONTENT.steps.map((s) =>
  el("li", {}, el("span", { className: "plot yes" }), el("span", { className: "when" }, s.when), el("p", {}, s.what))));

$("email").append(el("a", { href: `mailto:${CONTENT.email}`, textContent: CONTENT.email }));
$("links").append(...CONTENT.links.map((l) =>
  el("li", {}, el("a", { href: l.url, textContent: l.label }))));

/* Bali time sets the clock and the sky, until the visitor clicks the sun */

const HOURS = ["dawn", "day", "dusk", "night"];
let picked = false;

function setSky(name) {
  if (document.documentElement.dataset.sky === name) return;
  document.documentElement.dataset.sky = name;
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue("--sky-a").trim();
  dispatchEvent(new Event("sky"));
}

function tick() {
  const now = new Date();
  $("clock").textContent = now.toLocaleTimeString("en-GB", { timeZone: "Asia/Makassar", hour: "2-digit", minute: "2-digit" });
  const hour = Number($("clock").textContent.slice(0, 2));
  if (!picked) setSky(hour < 5 || hour >= 19 ? "night" : hour < 8 ? "dawn" : hour < 17 ? "day" : "dusk");
}
$("sun").addEventListener("click", () => {
  picked = true;
  setSky(HOURS[(HOURS.indexOf(document.documentElement.dataset.sky) + 1) % HOURS.length]);
});
tick();
setInterval(tick, 15000);

/* Terrace puzzle */

const N = 4, W = 80, H = 40, STEP = 26, BASE = 190;
let board, angles, turns, focused = 0;

const place = (r, c) => ({ x: (c - r) * W, y: (c + r) * (H + STEP), drop: (2 * (N - 1) - r - c) * STEP + BASE });
const diamond = (x, y, s = 1) => `M${x} ${y - H * s}L${x + W * s} ${y}L${x} ${y + H * s}L${x - W * s} ${y}Z`;
const iso = (x, y) => `matrix(.8 .4 -.8 .4 ${x} ${y})`;

function walls({ x, y, drop }) {
  let strata = "";
  for (let k = STEP; k < drop; k += STEP) strata += `M${x - W} ${y + k}l${W} ${H}l${W} ${-H}`;
  return `<path class="wall-l" d="M${x - W} ${y}L${x} ${y + H}v${drop}L${x - W} ${y + drop}Z"/>
    <path class="wall-r" d="M${x + W} ${y}L${x} ${y + H}v${drop}L${x + W} ${y + drop}Z"/><path class="strata" d="${strata}"/>`;
}

function channel(mask) {
  const ends = [[UP, "M0 0V-51"], [RIGHT, "M0 0H51"], [DOWN, "M0 0V51"], [LEFT, "M0 0H-51"]];
  const d = ends.filter(([bit]) => mask & bit).map(([, p]) => p).join("");
  return `<path class="bank" d="${d}"/><circle class="bank-end" r="15"/>
    <path class="bed" d="${d}"/><circle class="bed-end" r="8"/>
    <g class="water"><path class="stream" d="${d}"/><circle class="stream-end" r="8"/></g>`;
}

// Water dropping down the wall to the next terrace: s is -1 for the left wall, 1 for the right.
const fall = ({ x, y }, s, name) =>
  `<path class="water fall ${name}" d="M${x + s * 45.2} ${y + 17.4}L${x + s * 34.8} ${y + 22.6}v${STEP}L${x + s * 45.2} ${y + 17.4 + STEP}Z"/>`;

// Rows of rice in the four corners the channel never crosses.
function rice({ x, y }) {
  let d = "";
  for (const u of [-39, -30, -21, 21, 30, 39]) for (const v of [-39, -30, -21, 21, 30, 39]) {
    const px = x + (u - v) * 0.8, py = y + (u + v) * 0.4;
    d += `M${px} ${py}l-2.5 -6M${px} ${py}v-8M${px} ${py}l2.5 -6`;
  }
  return `<path class="rice" style="transform-origin:${x}px ${y}px" d="${d}"/>`;
}

function draw() {
  const spring = place(-1, 0);
  let clips = "", tiles = `<g class="wet">${walls(spring)}${fall(spring, -1, "down")}<path class="rim" d="${diamond(spring.x, spring.y)}"/>
    <g transform="${iso(spring.x, spring.y)}">${channel(DOWN)}</g></g>`;
  const order = board.map((_, i) => i).sort((a, b) => (Math.floor(a / N) + a % N) - (Math.floor(b / N) + b % N));
  for (const i of order) {
    const p = place(Math.floor(i / N), i % N);
    clips += `<clipPath id="plot${i}"><path d="${diamond(p.x, p.y, 0.93)}"/></clipPath>`;
    tiles += `<g class="tile" data-i="${i}" role="button" style="--o:${Math.floor(i / N) + i % N}">
      ${walls(p)}${fall(p, -1, "down")}${fall(p, 1, "right")}<path class="rim" d="${diamond(p.x, p.y)}"/><path class="soil" d="${diamond(p.x, p.y, 0.93)}"/>
      <use class="water" href="#sky" clip-path="url(#plot${i})"/>
      ${rice(p)}
      <g transform="${iso(p.x, p.y)}"><g class="turner">${channel(board[i])}</g></g>
      <path class="focus" d="${diamond(p.x, p.y, 0.96)}"/></g>`;
  }
  $("board").innerHTML = `<defs>
      <linearGradient id="air" gradientUnits="userSpaceOnUse" x1="0" y1="-40" x2="0" y2="440">
        <stop offset="0" class="air-1"/><stop offset=".5" class="air-2"/><stop offset="1" class="air-3"/></linearGradient>
      <filter id="soft" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
      <g id="sky"><path fill="url(#air)" d="M-330-125h660v600h-660z"/>
        <circle class="orb" cx="118" cy="212" r="19"/>
        <g class="cloud" filter="url(#soft)">
          <ellipse cx="-90" cy="118" rx="96" ry="13"/><ellipse cx="-40" cy="104" rx="52" ry="15"/>
          <ellipse cx="150" cy="168" rx="84" ry="10"/><ellipse cx="-168" cy="232" rx="92" ry="13"/>
          <ellipse cx="38" cy="296" rx="118" ry="15"/><ellipse cx="84" cy="280" rx="54" ry="16"/>
          <ellipse cx="-36" cy="388" rx="70" ry="10"/></g></g>${clips}</defs>${tiles}`;
}

function update() {
  const depth = flow(board, N);
  for (const t of $("board").querySelectorAll(".tile")) {
    const i = Number(t.dataset.i), wet = depth[i] >= 0;
    t.classList.toggle("wet", wet);
    t.style.setProperty("--wait", `${wet ? 120 + depth[i] * 70 : 0}ms`);
    t.querySelector(".turner").style.transform = `rotate(${angles[i]}deg)`;
    t.classList.toggle("falls-down", wet && i + N < N * N && !!(board[i] & DOWN && board[i + N] & UP));
    t.classList.toggle("falls-right", wet && i % N < N - 1 && !!(board[i] & RIGHT && board[i + 1] & LEFT));
    t.setAttribute("tabindex", i === focused ? 0 : -1);
    t.setAttribute("aria-label", `Terrace row ${Math.floor(i / N) + 1}, column ${i % N + 1}, ${wet ? "watered" : "dry"}. Turn channel`);
  }
  const count = depth.filter((d) => d >= 0).length, done = count === N * N;
  $("score").textContent = done ? `All ${count} terraces watered in ${turns} ${turns === 1 ? "turn" : "turns"}` : `${count} of ${N * N} terraces watered`;
  $("hint").hidden = done;
}

function start() {
  board = newBoard(N);
  angles = board.map(() => 0);
  turns = 0;
  draw();
  update();
}

function turnTile(tile) {
  const i = Number(tile.dataset.i);
  board[i] = turn(board[i]);
  angles[i] += 90;
  turns++;
  focused = i;
  update();
}

$("board").addEventListener("click", (e) => {
  const tile = e.target.closest(".tile");
  if (tile) turnTile(tile);
});
$("board").addEventListener("keydown", (e) => {
  const tile = e.target.closest(".tile");
  if (!tile) return;
  const i = Number(tile.dataset.i), r = Math.floor(i / N), c = i % N;
  const next = { ArrowUp: r > 0 && i - N, ArrowDown: r < N - 1 && i + N, ArrowLeft: c > 0 && i - 1, ArrowRight: c < N - 1 && i + 1 }[e.key];
  if (e.key === "Enter" || e.key === " ") turnTile(tile);
  else if (typeof next === "number") {
    focused = next;
    update();
    $("board").querySelector(`[data-i="${next}"]`).focus();
  } else if (!e.key.startsWith("Arrow")) return;
  e.preventDefault();
});
$("again").addEventListener("click", start);
start();
