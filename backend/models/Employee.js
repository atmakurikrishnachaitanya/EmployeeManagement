
const mongoose = require("mongoose");

// Define Employee Schema
const employeeSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        department: {
            type: String,
            required: true
        },

        salary: {
            type: Number,
            required: true,
            min: 0
        }
    },
    {
        timestamps: true
    }
);

// Create Employee Model
const Employee = mongoose.model(
    "Employee",
    employeeSchema
);

module.exports = Employee;
