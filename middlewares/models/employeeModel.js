const fs = require("fs");
const DB_FILE = "db.json";

function readData() {
  return JSON.parse(fs.readFileSync(DB_FILE, "utf-8")).employees;
}

function writeData(employees) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ employees }, null, 2));
}

function getAllEmployees() {
  return readData();
}

function addEmployee(emp) {
  const employees = readData();
  emp.id = employees.length + 1;
  employees.push(emp);
  writeData(employees);
  return emp;
}

function updateEmployee(id, updated) {
  const employees = readData();
  const idx = employees.findIndex(e => e.id === id);
  if (idx === -1) return null;
  employees[idx] = { ...employees[idx], ...updated };
  writeData(employees);
  return employees[idx];
}

function deleteEmployee(id) {
  const employees = readData();
  const idx = employees.findIndex(e => e.id === id);
  if (idx === -1) return null;
  const deleted = employees.splice(idx, 1);
  writeData(employees);
  return deleted[0];
}

module.exports = { getAllEmployees, addEmployee, updateEmployee, deleteEmployee };
