const express = require("express");
const router = express.Router();
const controller = require("../controllers/employeeController");
const roleCheck = require("../middlewares/roleCheckMiddleware");

// View all employees (admin + hr)
router.get("/", controller.getEmployees);

// Add employee (admin only)
router.post("/", roleCheck("admin"), controller.addEmployee);

// Update employee (admin + hr)
router.put("/:id", roleCheck("admin","hr"), controller.updateEmployee);

// Delete employee (admin only)
router.delete("/:id", roleCheck("admin"), controller.deleteEmployee);

module.exports = router;
