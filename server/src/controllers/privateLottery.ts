import { Response } from "express";
import { Lottery } from "../models/Lottery";
import { Ticket } from "../models/Ticket";
import { Transaction } from "../models/Transaction";
import { User } from "../models/User";
import { AuthRequest } from "../middlewares/auth";
import crypto from "crypto";
import z from "zod";

const createPrivateDangoSchema = z.object({
  slotPrice: z.number().positive(),
  slotCount: z.number().positive().int().max(100),
  drawDate: z.string().optional(),
  invitePassword: z.string().optional(),
  creatorPicks: z.array(z.number().int().positive()).max(3).optional(),
});

// @desc    Create a private dango (any user)
// @route   POST /api/lotteries/private
// @access  Private
export const createPrivateDango = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ message: "Not authorized" });
      return;
    }

    const validatedData = createPrivateDangoSchema.parse(req.body);
    const { slotPrice, slotCount, drawDate, invitePassword, creatorPicks } = validatedData;

    const totalPrize = slotPrice * slotCount;

    // --- Escrow Check ---
    // Creator must have enough balance to cover the full prize pool upfront.
    // This guarantees the winner will always be paid even if not all slots are sold.
    if (user.balance < totalPrize) {
      res.status(400).json({
        message: `Insufficient balance. You need ₦${totalPrize.toLocaleString()} to guarantee the prize pool, but your balance is ₦${user.balance.toLocaleString()}.`,
      });
      return;
    }

    // Lock the full prize pool from the creator's balance (escrow)
    const freshUser = await User.findById(user._id);
    if (!freshUser || freshUser.balance < totalPrize) {
      res.status(400).json({ message: "Insufficient balance" });
      return;
    }
    freshUser.balance -= totalPrize;
    await freshUser.save();

    // Record the escrow as a transaction
    await Transaction.create({
      user: user._id,
      amount: totalPrize,
      type: "ticket_purchase", // closest semantic: funds locked for payout
      status: "completed",
      reference: `escrow_private_dango`,
    });

    // Generate a unique invite code
    let inviteCode: string;
    let isUnique = false;
    do {
      inviteCode = crypto.randomBytes(5).toString("hex").toUpperCase(); // 10 chars
      const existing = await Lottery.findOne({ inviteCode });
      isUnique = !existing;
    } while (!isUnique);

    const picksCount = creatorPicks?.length || 0;

    const lottery = await Lottery.create({
      title: `Private Dango by ${user.name}`,
      totalPrize,
      slotCount,
      slotPrice,
      slotsLeft: slotCount - picksCount,
      drawDate: drawDate ? new Date(drawDate) : undefined,
      type: "private",
      createdBy: user._id,
      inviteCode,
      invitePassword: invitePassword || undefined,
    });

    // If creator picks their own numbers, create tickets for them
    if (creatorPicks && creatorPicks.length > 0) {
      const ticketDocs = creatorPicks.map((num) => ({
        user: user._id,
        lottery: lottery._id,
        ticketNumber: String(num),
        status: "active",
      }));
      await Ticket.insertMany(ticketDocs);

      // Creator's slot purchases refund part of the escrow back out of their balance
      // (they are paying themselves, so the net cost is just how many slots they take)
      freshUser.balance += slotPrice * picksCount;
      await freshUser.save();
    }

    // Return the lottery with the invite code (creator needs to share this)
    res.status(201).json({
      lottery,
      inviteCode,
      shareUrl: `${process.env.CLIENT_URL || "http://localhost:5173"}/join/${inviteCode}`,
      message: `Your private Dango is live! Share the invite code: ${inviteCode}`,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ message: error.issues[0].message });
    } else {
      console.error("Error creating private dango:", error);
      res.status(500).json({ message: "Server Error" });
    }
  }
};

// @desc    Get private dango by invite code
// @route   GET /api/lotteries/invite/:code
// @access  Private
export const joinByInviteCode = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { code } = req.params;

    const lottery = await Lottery.findOne({ inviteCode: code.toUpperCase(), type: "private" })
      .populate("createdBy", "name avatar")
      .select("-invitePassword"); // never expose the password hash

    if (!lottery) {
      res.status(404).json({ message: "Invalid invite code or dango not found" });
      return;
    }

    if (lottery.status !== "active") {
      res.status(400).json({ message: "This Dango is no longer active" });
      return;
    }

    res.json(lottery);
  } catch (error) {
    console.error("Error joining private dango:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Get all dangos created by the logged-in user
// @route   GET /api/lotteries/my-created
// @access  Private
export const getMyCreatedDangos = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ message: "Not authorized" });
      return;
    }

    const dangos = await Lottery.find({ createdBy: user._id })
      .sort({ createdAt: -1 });

    res.json(dangos);
  } catch (error) {
    console.error("Error fetching created dangos:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Verify invite password for a private dango
// @route   POST /api/lotteries/invite/:code/verify-password
// @access  Private
export const verifyInvitePassword = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { code } = req.params;
    const { password } = req.body;

    const lottery = await Lottery.findOne({ inviteCode: code.toUpperCase(), type: "private" });

    if (!lottery) {
      res.status(404).json({ message: "Dango not found" });
      return;
    }

    if (lottery.invitePassword && lottery.invitePassword !== password) {
      res.status(401).json({ message: "Incorrect password" });
      return;
    }

    res.json({ valid: true });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
