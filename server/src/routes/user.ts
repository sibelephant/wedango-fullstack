import express from "express";
import { getUserProfile, depositFunds, getUserTransactions } from "../controllers/user";
import { protect } from "../middlewares/auth";

const router = express.Router();

router.get("/profile", protect, getUserProfile);
router.post("/deposit", protect, depositFunds);
router.get("/transactions", protect, getUserTransactions);

export default router;
