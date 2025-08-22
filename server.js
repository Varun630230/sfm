const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());

let students = []; // in-memory data (no database)

// serve frontend
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// get all students
app.get("/students", (req, res) => {
  res.json(students);
});

// add student
app.post("/students", (req, res) => {
  students.push(req.body);
  res.json({ message: "Student added" });
});

// run server
app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
