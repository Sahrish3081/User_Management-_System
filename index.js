const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

// EJS setup
app.set("view engine", "ejs");
app.set("views", __dirname + "/views"); // safer approach // views folder root level par

// Routes
const userRoutes = require("./routes/userRoutes");
app.use("/users", userRoutes);

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/userDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Home route
app.get("/", (req, res) => {
    res.send("User Management API Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});