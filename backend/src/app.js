import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import pageRoutes from "./routes/pageRoutes.js";

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/pages", pageRoutes);

export default app;
