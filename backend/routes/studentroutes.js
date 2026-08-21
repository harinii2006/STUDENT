const express = require("express");

const router = express.Router();

// Test route
router.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Student routes are working!"
    });
});

// Get all students
router.get("/students", async (req, res) => {
    try {
        const Student = require("../models/students");
        const students = await Student.find();

        res.json(students);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching students",
            error: error.message
        });
    }
});

// Add a new student
router.post("/students", async (req, res) => {
    try {
        const Student = require("../models/students");

        const student = new Student({
            name: req.body.name,
            email: req.body.email,
            department: req.body.department,
            year: req.body.year
        });

        const savedStudent = await student.save();

        res.status(201).json({
            success: true,
            message: "Student added successfully",
            student: savedStudent
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error adding student",
            error: error.message
        });
    }
});

// Delete a student
router.delete("/students/:id", async (req, res) => {
    try {
        const Student = require("../models/students");

        await Student.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error deleting student",
            error: error.message
        });
    }
});

module.exports = router;