import { Request, Response } from "express";
import { Lottery } from "../models/Lottery";
import z from "zod";

const createLotterySchema = z.object({
  title: z.string().min(3),
  totalPrize: z.number().positive(),
  slotCount: z.number().positive(),
  slotPrice: z.number().positive(),
  drawDate: z.string().optional(),
});

// @desc    Get all lotteries
// @route   GET /api/lotteries
// @access  Public
export const getLotteries = async (req: Request, res: Response): Promise<void> => {
  try {
    const lotteries = await Lottery.find({});
    res.json(lotteries);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Get single lottery
// @route   GET /api/lotteries/:id
// @access  Public
export const getLotteryById = async (req: Request, res: Response): Promise<void> => {
  try {
    const lottery = await Lottery.findById(req.params.id);
    if (!lottery) {
      res.status(404).json({ message: "Lottery not found" });
      return;
    }
    res.json(lottery);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Create a lottery
// @route   POST /api/lotteries
// @access  Private/Admin
export const createLottery = async (req: Request, res: Response): Promise<void> => {
  try {
    const validatedData = createLotterySchema.parse(req.body);

    const lottery = await Lottery.create({
      ...validatedData,
      slotsLeft: validatedData.slotCount, // initially, slotsLeft is equal to slotCount
    });

    res.status(201).json(lottery);
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ message: error.issues[0].message });
    } else {
      res.status(500).json({ message: "Server Error" });
    }
  }
};

// @desc    Update a lottery
// @route   PUT /api/lotteries/:id
// @access  Private/Admin
export const updateLottery = async (req: Request, res: Response): Promise<void> => {
  try {
    const lottery = await Lottery.findByIdAndUpdate(req.params.id, req.body, { new: true });

    if (!lottery) {
      res.status(404).json({ message: "Lottery not found" });
      return;
    }

    res.json(lottery);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Delete a lottery
// @route   DELETE /api/lotteries/:id
// @access  Private/Admin
export const deleteLottery = async (req: Request, res: Response): Promise<void> => {
  try {
    const lottery = await Lottery.findByIdAndDelete(req.params.id);

    if (!lottery) {
      res.status(404).json({ message: "Lottery not found" });
      return;
    }

    res.json({ message: "Lottery removed" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
