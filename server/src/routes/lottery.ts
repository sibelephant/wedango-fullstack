import express from "express";
import {
  getLotteries,
  getLotteryById,
  createLottery,
  updateLottery,
  deleteLottery,
} from "../controllers/lottery";
import {
  createPrivateDango,
  joinByInviteCode,
  getMyCreatedDangos,
  verifyInvitePassword,
} from "../controllers/privateLottery";
import { protect, adminMode } from "../middlewares/auth";

const router = express.Router();

// Public Dango routes
router.route("/")
  .get(getLotteries)
  .post(protect, adminMode, createLottery);

// Private Dango routes — MUST be before /:id to avoid conflicts
router.post("/private", protect, createPrivateDango);
router.get("/my-created", protect, getMyCreatedDangos);
router.get("/invite/:code", protect, joinByInviteCode);
router.post("/invite/:code/verify-password", protect, verifyInvitePassword);

// Parameterised routes
router.route("/:id")
  .get(getLotteryById)
  .put(protect, adminMode, updateLottery)
  .delete(protect, adminMode, deleteLottery);

export default router;
