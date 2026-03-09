import express from "express";
import { purchaseTicket, getMyTickets } from "../controllers/ticket";
import { protect } from "../middlewares/auth";

const router = express.Router();

router.post("/purchase", protect, purchaseTicket);
router.get("/my-tickets", protect, getMyTickets);

export default router;
