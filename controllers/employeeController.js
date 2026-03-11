const pool = require("../db");

exports.getEmployees = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM employees");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.addEmployee = async (req, res) => {
  try {

    const { name, email, department, role, salary } = req.body;

    const result = await pool.query(
      "INSERT INTO employees (name,email,department,role,salary) VALUES ($1,$2,$3,$4,$5)",
      [name, email, department, role, salary]
    );

    res.json({ message: "Employee added successfully" });

  } catch (error) {

    console.error("ERROR:", error);   // prints error in terminal
    res.status(500).json({ error: error.message });

  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const id = req.params.id;

    await pool.query(
      "DELETE FROM employees WHERE id=$1",
      [id]
    );

    res.json({ message: "Employee deleted" });
  } catch (error) {
    res.status(500).json(error);
  }
};