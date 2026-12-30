// Everything that moves with the scroll. One frame reads positions and sets CSS variables.

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v) => Math.min(1, Math.max(0, v));
const course = $("course"), stream = $("stream");
const plots = [...document.querySelectorAll("#matrix .plot.yes")];
const stops = [...document.querySelectorAll("#steps .plot")];
const sections = [...document.querySelectorAll("section[id]")];
const navLinks = [...document.querySelectorAll("nav a")];
let depthAt = [], lastY = scrollY, queued = false;

// The stream winds through every stop on the timeline and runs on into the water below.
function layStream() {
  const box = course.getBoundingClientRect();
  const points = stops.map((s) => {
    const r = s.getBoundingClientRect();
    return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2];
  });
  const end = box.height + 54; // where the shoreline curve crosses the stream
  let d = `M${points[0][0]} 0`, prev = [points[0][0], 0];
  for (const [x, y] of [...points, [points[0][0], end]]) {
    const bend = (y - prev[1]) / 2;
    d += `C${prev[0]} ${prev[1] + bend} ${x} ${y - bend} ${x} ${y}`;
    prev = [x, y];
  }
  stream.setAttribute("height", end);
  for (const p of stream.children) p.setAttribute("d", d);
  const water = stream.lastElementChild, total = water.getTotalLength();
  depthAt = Array.from({ length: 81 }, (_, i) => [water.getPointAtLength((total * i) / 80).y, (total * i) / 80]);
  water.style.strokeDasharray = `${total} ${total}`;
}

function frame() {
  queued = false;
  const vh = innerHeight, y = scrollY;

  const hero = $("hero"), stage = hero.firstElementChild;
  const p = still ? 0 : clamp(y / (hero.offsetHeight - stage.offsetHeight || 1));
  hero.style.setProperty("--p", p);
  hero.classList.toggle("left", p > 0.45);

  const photo = document.querySelector(".about img"), pr = photo.getBoundingClientRect();
  photo.style.setProperty("--v", still ? 0.5 : clamp((vh - pr.top) / (vh + pr.height)));

  const cards = [...$("cards").children];
  cards.forEach((card, i) => {
    const r = card.getBoundingClientRect(), next = cards[i + 1];
    card.style.setProperty("--q", next && !still ? clamp(1 - (next.getBoundingClientRect().top - r.top) / r.height) : 0);
    card.style.setProperty("--s", still ? 0 : clamp(1 - r.top / vh));
  });

  $("edge").style.setProperty("--e", still ? 1 : clamp(1 - $("edge").getBoundingClientRect().top / vh));

  const table = $("matrix").getBoundingClientRect();
  const filled = still ? 1 : clamp((vh * 0.85 - table.top) / table.height);
  plots.forEach((plot, i) => plot.classList.toggle("on", filled > i / plots.length));

  const head = still ? Infinity : vh * 0.65 - course.getBoundingClientRect().top;
  const reached = depthAt.find(([depth]) => depth >= head) || depthAt[depthAt.length - 1];
  stream.lastElementChild.style.strokeDashoffset = depthAt[depthAt.length - 1][1] - (head <= 0 ? 0 : reached[1]);
  stops.forEach((s) => {
    const on = s.offsetTop + s.offsetParent.offsetTop + s.offsetHeight / 2 <= head;
    s.classList.toggle("on", on);
    s.parentElement.classList.toggle("reached", on);
  });

  const bar = $("bar");
  bar.classList.toggle("solid", $("about").getBoundingClientRect().top < 72);
  if (Math.abs(y - lastY) > 4) {
    bar.classList.toggle("away", y > lastY && y > vh * 0.5);
    lastY = y;
  }
  const current = sections.filter((s) => s.getBoundingClientRect().top < vh * 0.4).pop();
  for (const a of navLinks) {
    if (current && a.hash === `#${current.id}`) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  }
}

const queue = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
addEventListener("scroll", queue, { passive: true });
addEventListener("layout", queue);
new ResizeObserver(() => { layStream(); queue(); }).observe(course);
addEventListener("resize", queue);
layStream();
frame();

// Contour maps lean toward the pointer, the peak most of all.
if (!still) $("cards").addEventListener("pointermove", (e) => {
  const card = e.target.closest(".card");
  if (!card || e.pointerType === "touch") return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
  card.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
});

// Registered as colors so the browser can fade the whole landscape between hours.
if (CSS.registerProperty) {
  const names = ["sky-a", "sky-m", "sky-b", "far", "mid", "on-sky", "off-sky", "air-1", "air-2", "air-3", "cloud", "orb", "stream",
    "wall-l", "wall-r", "rim", "soil", "bed", "rice", "stubble", "deep-1", "deep-2", "deep-3"].map((n) => `--${n}`);
  for (const name of names) CSS.registerProperty({ name, syntax: "<color>", inherits: true, initialValue: "transparent" });
  if (!still) requestAnimationFrame(() => requestAnimationFrame(() => {
    document.documentElement.style.transition = names.map((n) => `${n} 1.2s ease`).join();
  }));
}
