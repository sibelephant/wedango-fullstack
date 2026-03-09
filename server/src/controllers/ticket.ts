import { Request, Response } from "express";
import { Lottery } from "../models/Lottery";
import { Ticket } from "../models/Ticket";
import { Transaction } from "../models/Transaction";
import { User } from "../models/User";
import { AuthRequest } from "../middlewares/auth";
import crypto from "crypto";

// @desc    Purchase lottery tickets
// @route   POST /api/tickets/purchase
// @access  Private
export const purchaseTicket = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { lotteryId, quantity } = req.body;
    const user = req.user;

    if (!user) {
      res.status(401).json({ message: "User not found" });
      return;
    }

    if (!lotteryId || !quantity || quantity <= 0) {
      res.status(400).json({ message: "Invalid purchase request" });
      return;
    }

    const lottery = await Lottery.findById(lotteryId);
    if (!lottery) {
      res.status(404).json({ message: "Lottery not found" });
      return;
    }

    if (lottery.status !== "active") {
      res.status(400).json({ message: "Lottery is not active" });
      return;
    }

    if (lottery.slotsLeft < quantity) {
      res.status(400).json({ message: `Only ${lottery.slotsLeft} slots left` });
      return;
    }

    const totalCost = lottery.slotPrice * quantity;

    if (user.balance < totalCost) {
      res.status(400).json({ message: "Insufficient balance" });
      return;
    }

    // Process Purchase
    user.balance -= totalCost;
    await user.save();

    lottery.slotsLeft -= quantity;
    if (lottery.slotsLeft === 0) {
      lottery.status = "completed";
      // This is where we might trigger a draw logic in a real application
    }
    await lottery.save();

    // Create Transaction Record
    await Transaction.create({
      user: user._id,
      amount: totalCost,
      type: "ticket_purchase",
      status: "completed",
    });

    // Generate Tickets
    const newTickets = [];
    for (let i = 0; i < quantity; i++) {
      newTickets.push({
        user: user._id,
        lottery: lottery._id,
        ticketNumber: crypto.randomBytes(4).toString("hex").toUpperCase(),
        status: "active",
      });
    }

    const tickets = await Ticket.insertMany(newTickets);

    res.status(201).json({ message: "Purchase successful", tickets });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Get user's tickets
// @route   GET /api/tickets/my-tickets
// @access  Private
export const getMyTickets = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ message: "User not found" });
      return;
    }

    const { tab, status, date } = req.query;

    const query: any = { user: user._id };

    if (tab === "ongoing") {
      query.status = "active";
    } else if (tab === "history") {
      if (status === "Win") {
        query.status = "won";
      } else if (status === "Loss") {
        query.status = "lost";
      } else {
        query.status = { $in: ["won", "lost"] };
      }

      if (date && date !== "All Time") {
        const now = new Date();
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        
        if (date === "Today") {
          query.createdAt = { $gte: startOfDay };
        } else if (date === "This Week") {
          const startOfWeek = new Date(startOfDay);
          startOfWeek.setDate(startOfDay.getDate() - startOfDay.getDay());
          query.createdAt = { $gte: startOfWeek };
        } else if (date === "This Month") {
          const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
          query.createdAt = { $gte: startOfMonth };
        }
      }
    }

    const tickets = await Ticket.find(query)
      .populate("lottery", "title drawDate totalPrize winningNumber status")
      .sort({ createdAt: -1 });
      
    res.json(tickets);
  } catch (error) {
    console.error("Error fetching tickets:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
