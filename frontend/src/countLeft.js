export function countLeft(todos) {
  return todos.filter((todo) => !todo.done).length;
}
