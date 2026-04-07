import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_NAME;
const client = new MongoClient(uri);
let db;
let movieCollection;

const initialMovies = [
  { id: 1, title: "Inception", director: "Christopher Nolan", year: 2010 },
  { id: 2, title: "The Matrix", director: "The Wachowskis", year: 1999 },
  { id: 3, title: "Parasite", director: "Bong Joon-ho", year: 2019 },
];

export const initDatabase = async () => {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    db = client.db(dbName);
    movieCollection = db.collection("movies");

    const count = await movieCollection.countDocuments();
    if (count === 0) {
      const result = await movieCollection.insertMany(initialMovies);
      console.log("Some initial movies have been added to the database.");
    } else {
      console.log("There were some movies in the database already.");
    }
  } catch (err) {
    console.error("Error connecting to MongoDB:", err);
    throw err;
  }
};

export const getDb = () => db;
export const getMovieCollection = () => movieCollection;
