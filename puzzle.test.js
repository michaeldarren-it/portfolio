// Run with: node puzzle.test.js
const assert = require("node:assert");
const { turn, solvedBoard, flow, newBoard } = require("./puzzle.js");

for (let i = 0; i < 500; i++) {
  assert(flow(solvedBoard(4), 4).every((d) => d >= 0), "every generated board can be solved");
  const wet = flow(newBoard(4), 4).filter((d) => d >= 0).length;
  assert(wet >= 5 && wet <= 8, "a new board opens partly watered");
}
assert.strictEqual(turn(8), 1, "left turns to up");
assert.strictEqual(turn(turn(turn(turn(7)))), 7, "four turns is a full circle");
assert.deepStrictEqual(flow([2, 4, 1, 1], 2), [-1, -1, -1, -1], "a closed spring waters nothing");
console.log("ok");
