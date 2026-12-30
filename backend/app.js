const express = require("express");
const { addTodo, getTodos } = require("./todos");

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/todos", (req, res) => {
  res.json(getTodos());
});

app.post("/api/todos", (req, res) => {
  const todo = addTodo(req.body.title);
  if (!todo) {
    return res.status(400).json({ error: "Title is required" });
  }
  res.status(201).json(todo);
});

module.exports = app;
