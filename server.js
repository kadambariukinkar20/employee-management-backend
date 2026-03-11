const path = require("path");

// explicitly load .env from backend folder regardless of where the process is started
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

// debug logging - remove or disable in production
console.log("DB PASSWORD:", process.env.DB_PASSWORD);

const express = require("express");
const cors = require("cors");

const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/employees", employeeRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});