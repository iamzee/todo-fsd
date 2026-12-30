// Todos live in memory, so the list resets when the server restarts.
const todos = [
  { id: 1, title: "Learn GitHub Actions", done: false },
  { id: 2, title: "Push some code", done: true },
];

function getTodos() {
  return todos;
}

function addTodo(title) {
  if (!title) return null;
  const todo = { id: todos.length + 1, title, done: false };
  todos.push(todo);
  return todo;
}

module.exports = { getTodos, addTodo };
