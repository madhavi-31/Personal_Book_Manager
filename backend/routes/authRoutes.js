import express from "express";
import { getMe, login, register } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", (request, response) => {
  response.status(200).json({ message: "Logged out" });
});
router.get("/me", requireAuth, getMe);

export default router;
