const express = require("express");
const bodyParser = require("body-parser");
const morgan = require("morgan");
const employeeRoutes = require("./routes/employeeRoutes");
const loggerMiddleware = require("./middlewares/loggerMiddleware");

const app = express();
app.use(bodyParser.json());
app.use(morgan("dev"));
app.use(loggerMiddleware);

// Routes
app.use("/employees", employeeRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal Server Error" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Employee management server running on http://localhost:${PORT}`);
});
