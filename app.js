const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const morgan = require("morgan");

const app = express();
const PORT = 3000;
const DATA_FILE = "tasks.json";

app.use(bodyParser.json());
app.use(morgan("dev"));

// Utility to read/write tasks
const readTasks = () => {
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(data).tasks;
};

const writeTasks = (tasks) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify({ tasks }, null, 2));
};

// GET all tasks
app.get("/tasks", (req, res) => {
  res.json(readTasks());
});

// GET filter by tag
app.get("/tasks/filter", (req, res) => {
  const { tag } = req.query;
  if (!tag) return res.status(400).json({ error: "Tag query required" });

  const tasks = readTasks().filter((t) => t.tag.toLowerCase() === tag.toLowerCase());
  res.json(tasks);
});

// POST add task
app.post("/tasks", (req, res) => {
  const { title, description, tag, priority, status } = req.body;
  if (!title || !description || !tag || !priority || !status) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const tasks = readTasks();
  const newTask = {
    id: tasks.length + 1,
    title,
    description,
    tag,
    priority,
    status,
  };

  tasks.push(newTask);
  writeTasks(tasks);
  res.status(201).json(newTask);
});

// PUT update task
app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, tag, priority, status } = req.body;

  const tasks = readTasks();
  const taskIndex = tasks.findIndex((t) => t.id === parseInt(id));
  if (taskIndex === -1) return res.status(404).json({ error: "Task not found" });

  tasks[taskIndex] = { ...tasks[taskIndex], title, description, tag, priority, status };
  writeTasks(tasks);
  res.json(tasks[taskIndex]);
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;
  let tasks = readTasks();
  const taskIndex = tasks.findIndex((t) => t.id === parseInt(id));
  if (taskIndex === -1) return res.status(404).json({ error: "Task not found" });

  const deleted = tasks.splice(taskIndex, 1);
  writeTasks(tasks);
  res.json(deleted[0]);
});

// 404 handler
app.use((req, res) => {
  res.status(404).send("404 Not Found");
});

app.listen(PORT, () => {
  console.log(`Task Tracker running on http://localhost:${PORT}`);
});
