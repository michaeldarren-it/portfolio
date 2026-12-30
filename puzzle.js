// Puzzle rules only, no drawing. Openings are bits, in clockwise order.
const UP = 1, RIGHT = 2, DOWN = 4, LEFT = 8;

const turn = (m) => ((m << 1) | (m >> 3)) & 15;

// Each terrace is fed from above or from the left, so the solved board always runs downhill.
function solvedBoard(n, random = Math.random) {
  const b = Array(n * n).fill(0);
  b[0] = UP;
  for (let i = 1; i < n * n; i++) {
    const r = Math.floor(i / n), c = i % n;
    const fromUp = c === 0 || (r > 0 && random() < 0.5);
    b[i] |= fromUp ? UP : LEFT;
    b[fromUp ? i - n : i - 1] |= fromUp ? DOWN : RIGHT;
  }
  return b;
}

// Steps from the spring for each terrace, or -1 when dry.
function flow(b, n) {
  const d = Array(n * n).fill(-1);
  for (let i = 0; i < n * n; i++) {
    const r = Math.floor(i / n), c = i % n, inlets = [];
    if (b[i] & UP) {
      if (i === 0) inlets.push(0);
      else if (r > 0 && d[i - n] >= 0 && b[i - n] & DOWN) inlets.push(d[i - n] + 1);
    }
    if (b[i] & LEFT && c > 0 && d[i - 1] >= 0 && b[i - 1] & RIGHT) inlets.push(d[i - 1] + 1);
    if (inlets.length) d[i] = Math.min(...inlets);
  }
  return d;
}

// Opens partly watered, so the idea is clear before the first move.
function newBoard(n) {
  for (;;) {
    const b = solvedBoard(n).map((m) => {
      for (let k = Math.random() < 0.5 ? 0 : Math.floor(Math.random() * 4); k > 0; k--) m = turn(m);
      return m;
    });
    const wet = flow(b, n).filter((d) => d >= 0).length;
    if (wet >= 5 && wet <= 8) return b;
  }
}

if (typeof module !== "undefined") module.exports = { turn, solvedBoard, flow, newBoard };
