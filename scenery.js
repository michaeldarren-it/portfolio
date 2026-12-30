// Draws the hero landscape: stars, terraced hills and palms.

let stars = "";
for (let i = 0; i < 90; i++) {
  const x = (i * 367.3) % 1440, y = (i * i * 13.7) % 420;
  stars += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(0.6 + (i % 4) * 0.35).toFixed(2)}"/>`;
}
$("stars").innerHTML = stars;

// Each band is one terrace further down the slope.
let bands = "";
for (let j = 0; j < 8; j++) {
  let d = "M0 400";
  for (let x = 0; x <= 1440; x += 20) {
    const y = 88 + j * 34 + 50 * Math.sin(x / 260 + 2.6 + j * 0.16) + 14 * Math.sin(x / 97 + j * 0.5);
    d += `L${x} ${y.toFixed(1)}`;
  }
  bands += `<path style="--j:${j}" d="${d}L1440 400Z"/>`;
}
$("mid").innerHTML = bands;

function palm(x, base, h, lean) {
  const tx = x + lean, ty = base - h;
  let d = `<path class="trunk" d="M${x} ${base}Q${x + lean * 0.1} ${base - h * 0.6} ${tx} ${ty}"/>`;
  for (const a of [-172, -146, -118, -84, -52, -24, 4, 28, 168]) {
    const r = (a * Math.PI) / 180, len = h * 0.42;
    const ex = tx + Math.cos(r) * len, ey = ty + Math.sin(r) * len * 0.55 + len * 0.42;
    const cx = tx + Math.cos(r) * len * 0.6, cy = ty + Math.sin(r) * len * 0.8 - len * 0.12;
    d += `<path d="M${tx} ${ty}Q${cx} ${cy - 5} ${ex} ${ey}Q${cx} ${cy + 9} ${tx} ${ty}Z"/>`;
  }
  return d;
}
$("palms").innerHTML = palm(150, 262, 168, 34) + palm(210, 262, 116, -26) + palm(262, 262, 84, 22);
