import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";
import {
  createBook,
  deleteBook,
  getBooks,
  getDashboard,
  updateBook,
} from "../controllers/bookController.js";

const router = express.Router();

router.use(requireAuth);
router.post("/", createBook);
router.get("/dashboard", getDashboard);
router.get("/", getBooks);
router.patch("/:id", updateBook);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);

export default router;
