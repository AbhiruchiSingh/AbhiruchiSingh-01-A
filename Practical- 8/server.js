
const express = require("express");

const app = express();

const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));

// Set EJS as template engine
app.set("view engine", "ejs");

// Route 1: Home
app.get("/", (req, res) => {

    res.render("home");

});

// Route 2: About
app.get("/about", (req, res) => {

    res.render("about");

});

// Route 3: Contact
app.get("/contact", (req, res) => {

    res.render("contact");

});

// Route 4: Handle POST request
app.post("/submit", (req, res) => {

    const name = req.body.name;

    res.render("result", { name: name });

});

// Route 5: Services
app.get("/services", (req, res) => {

    res.send("Welcome to our Services Page");

});

// Start server
app.listen(PORT, () => {

    console.log(
        `Server running at http://localhost:${PORT}`
    );

});
