import express from "express";
import { Movie, Show } from "../models.js";

const router = express.Router();

// get all movies
router.get("/movies", async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
});

// get one movie
router.get("/movies/:id", async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: "Movie not found" });
    res.json(movie);
  } catch (err) {
    res.status(404).json({ message: "Movie not found" });
  }
});

// get shows for movie
router.get("/movies/:id/shows", async (req, res) => {
  const shows = await Show.find({ movie: req.params.id });
  res.json(shows);
});

// get one show
router.get("/shows/:id", async (req, res) => {
  try {
    const show = await Show.findById(req.params.id).populate("movie");
    if (!show) return res.status(404).json({ message: "Show not found" });
    res.json(show);
  } catch (err) {
    res.status(404).json({ message: "Show not found" });
  }
});

export default router;

