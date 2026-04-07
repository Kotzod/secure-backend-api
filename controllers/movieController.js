import { generateNextId, validateMovieData } from "../utils/movieUtils.js";

export const getAllMovies = async (req, res) => {
  try {
    const { getMovieCollection } = await import("../config/dbConfig.js");
    const movieCollection = getMovieCollection();
    let result = await movieCollection.find({}).toArray();

    if (req.query.director) {
      result = result.filter((movie) =>
        movie.director.toLowerCase().includes(req.query.director.toLowerCase())
      );
    }

    if (req.query.year) {
      const year = parseInt(req.query.year);
      if (isNaN(year)) return res.status(400).send("Year must be a number");
      result = result.filter((movie) => movie.year === year);
    }

    if (req.query.minYear) {
      const minYear = parseInt(req.query.minYear);
      if (isNaN(minYear))
        return res.status(400).send("minYear must be a number");
      result = result.filter((movie) => movie.year >= minYear);
    }

    if (req.query.title) {
      result = result.filter((movie) =>
        movie.title.toLowerCase().includes(req.query.title.toLowerCase())
      );
    }

    res.json(result);
  } catch (err) {
    console.error("Error fetching movies:", err);
    res.status(500).send("Internal Server Error");
  }
};

export const getMovieById = async (req, res) => {
  try {
    const { getMovieCollection } = await import("../config/dbConfig.js");
    const movieCollection = getMovieCollection();
    const id = parseInt(req.params.id);
    const movie = await movieCollection.findOne({ id: id });
    if (!movie) return res.status(404).send("Movie not found");
    return res.json(movie);
  } catch (error) {
    console.error("Error fetching movie by ID:", error);
    res.status(500).send("Internal Server Error");
  }
};

export const postMovie = async (req, res) => {
  try {
    const { getMovieCollection } = await import("../config/dbConfig.js");
    const movieCollection = getMovieCollection();
    const { title, director, year } = req.body;
    const newMovie = {
      id: await generateNextId(),
      title,
      director,
      year,
    };

    const result = await movieCollection.insertOne(newMovie);
    res.status(201).json(newMovie);
  } catch (error) {
    console.error("Error adding new movie:", error);
    res.status(500).send("Internal Server Error");
  }
};

export const updateMovie = async (req, res) => {
  try {
    const { getMovieCollection } = await import("../config/dbConfig.js");
    const movieCollection = getMovieCollection();
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).send("Invalid movie ID");

    const existing = await movieCollection.findOne({ id: id });

    if (!existing) return res.status(404).send("Movie not found");

    const updatedMovie = { ...existing, ...req.body };

    const error = validateMovieData(updatedMovie, true);
    if (error) return res.status(400).send(error);

    delete updatedMovie._id;

    await movieCollection.updateOne({ id: id }, { $set: updatedMovie });

    res.json(updatedMovie);
  } catch (error) {
    console.error("Error updating movie:", error);
    res.status(500).send("Internal Server Error");
  }
};

export const deleteMovie = async (req, res) => {
  try {
    const { getMovieCollection } = await import("../config/dbConfig.js");
    const movieCollection = getMovieCollection();
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).send("Invalid movie ID");

    const result = await movieCollection.deleteOne({ id: id });
    if (result.deletedCount === 0)
      return res.status(404).send("Movie not found");

    res.status(204).send();
  } catch (error) {
    console.error("Error deleting movie:", error);
    res.status(500).send("Internal Server Error");
  }
};
