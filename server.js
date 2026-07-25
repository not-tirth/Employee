import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import express from "express";
import { mongoConnect } from "./configuration/db.config.js";
import { crudRouter } from "./routes/crudRoutes.js";

const app = express();

app.use(express.json());
app.use("/api", crudRouter);

mongoConnect();

const PORT = process.env.PORT || 1000;
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
