import test from "node:test";
import assert from "node:assert";
import { countLeft } from "./countLeft.js";

test("counts only the todos that are not done", () => {
  const todos = [{ done: false }, { done: true }, { done: false }];
  assert.strictEqual(countLeft(todos), 2);
});

test("an empty list has nothing left", () => {
  assert.strictEqual(countLeft([]), 0);
});
