import { Request, Response } from "express";
import { User } from "../models/User";
import { Transaction } from "../models/Transaction";
import { AuthRequest } from "../middlewares/auth";

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
export const getUserProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ message: "User not found" });
      return;
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      balance: user.balance,
      role: user.role,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Simulate account deposit
// @route   POST /api/users/deposit
// @access  Private
export const depositFunds = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { amount } = req.body;
    const user = req.user;

    if (!user) {
      res.status(401).json({ message: "User not found" });
      return;
    }

    if (!amount || amount <= 0) {
      res.status(400).json({ message: "Invalid deposit amount" });
      return;
    }

    user.balance += amount;
    await user.save();

    await Transaction.create({
      user: user._id,
      amount,
      type: "deposit",
      status: "completed",
    });

    res.json({ message: "Deposit successful", balance: user.balance });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Get user transactions
// @route   GET /api/users/transactions
// @access  Private
export const getUserTransactions = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = req.user;
    if (!user) {
      res.status(401).json({ message: "User not found" });
      return;
    }

    const transactions = await Transaction.find({ user: user._id }).sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
