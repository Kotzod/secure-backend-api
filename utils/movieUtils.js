import { getMovieCollection } from "../config/dbConfig.js";

export const generateNextId = async () => {
  const movieCollection = getMovieCollection();
  const movies = await movieCollection.find({}).toArray();
  if (movies.length === 0) return 1;
  return Math.max(...movies.map((movie) => movie.id)) + 1;
};

export const validateMovieData = (movie) => {
  // Validate title
  if (
    !movie.title ||
    typeof movie.title !== "string" ||
    movie.title.trim() === ""
  ) {
    return "Invalid title";
  }

  // Validate director
  if (
    !movie.director ||
    typeof movie.director !== "string" ||
    movie.director.trim() === ""
  ) {
    return "Invalid director";
  }

  // Validate year
  if (typeof movie.year !== "number" || movie.year < 1888) {
    return "Invalid year";
  }

  return null;
};
