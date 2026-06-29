const express = require("express");
const morgan = require("morgan");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(morgan("dev"));

app.use((req, res, next) => {
    console.log("URL:", req.originalUrl);
    console.log("Method:", req.method);
    console.log("Time:", new Date().toLocaleString());
    console.log("IP:", req.ip);
    console.log("----------------");
    next();
});

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to My Backend Server!");
});

// About Route
app.get("/about", (req, res) => {
  res.json({
    project: "Backend Server Assignment",
    technology: "Node.js + Express"
  });
});

app.get("/student/:id", (req, res) => {
    res.json({
        studentId: req.params.id
    });
});

app.get("/search", (req, res) => {
    res.json({
        name: req.query.name,
        age: req.query.age
    });
});

app.post("/student", (req, res) => {
    res.json({
        message: "Student added successfully",
        data: req.body
    });
});

// Sample Student Data
let students = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

// Get all students
app.get("/students", (req, res) => {
  res.json(students);
});

// Add a new student
app.post("/students", (req, res) => {
  students.push(req.body);
  res.json({
    message: "Student added successfully!",
    students
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});