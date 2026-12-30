const test = require("node:test");
const assert = require("node:assert");
const { getTodos, addTodo } = require("./todos");

test("the list starts with two todos", () => {
  assert.strictEqual(getTodos().length, 2);
});

test("a new todo is not done yet", () => {
  const todo = addTodo("Write a workflow");
  assert.strictEqual(todo.done, false);
});

test("a todo without a title is rejected", () => {
  assert.strictEqual(addTodo(""), null);
});
