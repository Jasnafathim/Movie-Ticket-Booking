// load env variabale
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 3001;

// routes
const movieRoutes = require("./routes/movieRoutes");


app.use(cors());
app.use(express.json());

// frontend files
app.use(express.static(__dirname));

// home
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "home.html"));
});

// routes
app.use("/movies", movieRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
