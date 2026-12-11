
const express = require("express");
const router = express.Router();

let movies = [];

// add movie
router.post("/", (req, res) => {
    let movie = {
        id: movies.length + 1,
        movieName: req.body.movieName,
        description: req.body.description,
        duration: req.body.duration,
        showtime: req.body.showtime,
        date: req.body.date,
        theater: req.body.theater,
        image: req.body.image
    };
    movies.push(movie);
    res.status(201).json({
        message: "Movie added successfully",
        data: movie
    });
});

// display all movies
router.get("/", (req, res) => {
    res.json(movies);
});

// get movie by id
router.get("/:id", (req, res) => {

    let movieId = Number(req.params.id);
    let movie = movies.find(function(movie) {return movie.id === movieId;});

    if (!movie) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    res.json({
        message: "Movie details fetched successfully",
        data: movie
    });
});

module.exports = router;
