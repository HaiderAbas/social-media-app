import express from "express";
import postsController from "../controllers/postsController.js";

const router = express.Router();

// GET all posts
router.get("/posts", postsController.getPosts);

// POST a new post
router.post("/posts", postsController.createPost);

export default router;