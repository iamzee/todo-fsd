import { useEffect, useState } from "react";
import { countLeft } from "./countLeft.js";

// The title can be changed at build time with an environment variable.
const appTitle = import.meta.env.VITE_APP_TITLE || "Todo App";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetch("/api/todos")
      .then((res) => res.json())
      .then(setTodos);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!title) return;
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    const todo = await res.json();
    setTodos([...todos, todo]);
    setTitle("");
  }

  return (
    <main>
      <h1>{appTitle}</h1>
      <p>{countLeft(todos)} left to do</p>
      <form onSubmit={handleSubmit}>
        <input
          aria-label="New todo"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <button>Add</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.done ? "✅" : "⬜"} {todo.title}
          </li>
        ))}
      </ul>
    </main>
  );
}
