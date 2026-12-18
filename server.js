
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Sample student data
let students = [];

// Sample college notices
let notices = [
    {
        id: 1,
        title: "Exam Schedule",
        description: "MCA examination starts from 20 December."
    },
    {
        id: 2,
        title: "Annual Function",
        description: "Annual function registration is open."
    }
];

// GET API - Display all students
app.get("/api/students", (req, res) => {
    res.json(students);
});

// POST API - Register student
app.post("/api/students", (req, res) => {

    const { name, email, course } = req.body;

    if (!name || !email || !course) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const student = {
        id: students.length + 1,
        name,
        email,
        course
    };

    students.push(student);

    res.status(201).json({
        message: "Student registered successfully",
        data: student
    });
});

// GET API - Display notices
app.get("/api/notices", (req, res) => {
    res.json(notices);
});

// POST API - Add notice
app.post("/api/notices", (req, res) => {

    const notice = {
        id: notices.length + 1,
        title: req.body.title,
        description: req.body.description
    };

    if (!notice.title || !notice.description) {
        return res.status(400).json({
            message: "Please enter all notice details"
        });
    }

    notices.push(notice);

    res.status(201).json({
        message: "Notice added successfully",
        data: notice
    });
});

// PUT API - Update student
app.put("/api/students/:id", (req, res) => {

    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name ?? student.name;
    student.email = req.body.email ?? student.email;
    student.course = req.body.course ?? student.course;

    res.json({
        message: "Student updated successfully",
        data: student
    });
});

// DELETE API - Delete student
app.delete("/api/students/:id", (req, res) => {

    const id = Number(req.params.id);

    students = students.filter(s => s.id !== id);

    res.json({
        message: "Student deleted successfully"
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
