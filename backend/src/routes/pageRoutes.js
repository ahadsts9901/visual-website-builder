import express from "express";
import { savePage } from "../controllers/pageController.js";

const router = express.Router();

router.post("/", savePage);

export default router;
