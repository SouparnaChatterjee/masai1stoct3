const fs = require("fs");
const path = require("path");
const dbPath = path.join(__dirname, "..", "employees.json");

function readDB() {
  return JSON.parse(fs.readFileSync(dbPath, "utf-8"));
}
function writeDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

function getEmployees(req, res) {
  const db = readDB();
  res.json(db.employees);
}

function addEmployee(req, res) {
  const db = readDB();
  const newEmp = { id: Date.now(), ...req.body };
  db.employees.push(newEmp);
  writeDB(db);
  res.status(201).json(newEmp);
}

function updateEmployee(req, res) {
  const db = readDB();
  const id = Number(req.params.id);
  const emp = db.employees.find(e => e.id === id);
  if (!emp) return res.status(404).json({ error: "Employee not found" });

  Object.assign(emp, req.body);
  writeDB(db);
  res.json(emp);
}

function deleteEmployee(req, res) {
  const db = readDB();
  const id = Number(req.params.id);
  const index = db.employees.findIndex(e => e.id === id);
  if (index === -1) return res.status(404).json({ error: "Employee not found" });

  const deleted = db.employees.splice(index, 1);
  writeDB(db);
  res.json(deleted[0]);
}

module.exports = { getEmployees, addEmployee, updateEmployee, deleteEmployee };
