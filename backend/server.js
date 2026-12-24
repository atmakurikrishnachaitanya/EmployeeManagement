const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/healthz", (req, res) => {
    res.status(200).json({ status: "ok" });
});

// Employee routes
const employeeRoutes =
    require("./routes/employeeRoutes");

app.use("/api/employees", employeeRoutes);

// Database connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch(err => {
    console.log(err);
});

// Server port
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});