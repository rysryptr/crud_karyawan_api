const express = require("express");
const mysql = require("mysql2");

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "password",
  database: "riyo_surya_putra_2025",
});

db.connect((err) => {
  if (err) throw err;
  console.log("Database connected...");
});

//GET semua data dari view
app.get("/employees", (req, res) => {
  const sql = "SELECT * FROM view_divisi_pegawai";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

//Search employee
app.get("/employees/search", (req, res) => {
  const { name } = req.query;
  const sql = "SELECT * FROM view_divisi_pegawai WHERE nama LIKE ?";
  db.query(sql, [`%${name}%`], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

//Insert employee
app.post("/employees/", (req, res) => {
  const { name, email, div_id } = req.body;
  const sql = "INSERT INTO pegawai (nama, email, id_div) values (?,?,?)";
  db.query(sql, [name, email, div_id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({
      message: "Employee inserted successfully!",
      id: result.insertId,
    });
  });
});

//Update employee
app.put("/employees/:id", (req, res) => {
  const { id } = req.params;
  const { nama, email, id_div } = req.body;
  const sql =
    "UPDATE pegawai SET nama = ?, email = ?, id_div = ? WHERE id_peg = ?";
  db.query(sql, [nama, email, id_div, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({
      message: "Employee updated successfully!",
      id: result.insertId,
    });
  });
});

//delete employee
app.delete("/employees/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM pegawai WHERE id_peg = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Employee deleted successfully!" });
  });
});
