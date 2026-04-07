import dotenv from "dotenv";
dotenv.config();

import express from "express";
import authenticationRouter from "./routes/authentication.js";

const port = process.env.PORT;

const { initDatabase } = await import("./config/dbConfig.js");
const { default: movieRouter } = await import("./routes/movies.js");

await initDatabase();

const app = express();
app.use(express.json());
app.use("/", movieRouter);

app.use("/auth", authenticationRouter);

app.use((req, res) => {
  res.status(404).send("404 Not Found");
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
