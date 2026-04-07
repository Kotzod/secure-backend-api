import { Router } from "express";
import {
  getAllMovies,
  getMovieById,
  postMovie,
  updateMovie,
  deleteMovie,
} from "../controllers/movieController.js";
import { validateMovie } from "../middlewear/validateMovie.js";
import { logger } from "../middlewear/logger.js";
import { authenticateToken } from "../middlewear/authenticate.js";

const movieRouter = Router();

movieRouter.get("/", (req, res) => {
  res.send(`
    <h1>Welcome to the Movies API</h1>
  `);
});

movieRouter.get("/movies", logger, getAllMovies);
movieRouter.post("/movies", authenticateToken, validateMovie, postMovie);
movieRouter.get("/movies/:id", getMovieById);
movieRouter.put("/movies/:id", authenticateToken, validateMovie, updateMovie);
movieRouter.delete("/movies/:id", authenticateToken, deleteMovie);

export default movieRouter;
