import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import postRoute from "./src/routes/postRoute.js";

const app = express();

app.use("/api", postRoute);

app.use(bodyParser.json({ limit: "30 mb", extended: true }));
app.use(bodyParser.urlencoded({ limit: "30 mb", extended: true }));

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/socialApp")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


app.listen(8000, () => console.log("Server running on port 8000"));
