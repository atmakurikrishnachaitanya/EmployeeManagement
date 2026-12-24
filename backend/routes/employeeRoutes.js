
const express = require("express");

const router = express.Router();

const Employee = require("../models/Employee");

// 1. INSERT EMPLOYEE
router.post("/", async (req, res) => {
    try {
        const employee = new Employee(req.body);

        await employee.save();

        res.status(201).json({
            message: "Employee added successfully",
            employee
        });

    } catch (err) {

        if (err.code === 11000) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        res.status(400).json({
            message: err.message
        });
    }
});


// 2. DISPLAY ALL EMPLOYEES
router.get("/", async (req, res) => {
    try {
        const employees = await Employee.find();

        res.status(200).json(employees);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});


// 3. UPDATE EMPLOYEE
router.put("/:id", async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json({
            message: "Employee updated successfully",
            employee
        });

    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        res.status(400).json({
            message: err.message
        });
    }
});


// 4. DELETE EMPLOYEE
router.delete("/:id", async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(
            req.params.id
        );

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json({
            message: "Employee deleted successfully"
        });

    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

module.exports = router;
