import mongoose from "mongoose";
import dotenv from "dotenv";
import { connectDB } from "../config/db";
import { Lottery } from "../models/Lottery";
import { User } from "../models/User";

dotenv.config();

const initialGames = [
  {
    title: "100k Mega Draw",
    totalPrize: 100000,
    slotCount: 100,
    slotPrice: 1000,
    slotsLeft: 80,
    drawDate: new Date("2025-10-24"),
  },
  {
    title: "1k Rapid Draw 1",
    totalPrize: 1000,
    slotCount: 10,
    slotPrice: 100,
    slotsLeft: 8,
    drawDate: null,
  },
  {
    title: "1k Rapid Draw 2",
    totalPrize: 1000,
    slotCount: 10,
    slotPrice: 100,
    slotsLeft: 10,
    drawDate: null,
  },
  {
    title: "1k Rapid Draw 3",
    totalPrize: 1000,
    slotCount: 10,
    slotPrice: 100,
    slotsLeft: 5,
    drawDate: null,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log("Cleaning existing data...");
    await Lottery.deleteMany({});
    // await User.deleteMany({}); // Uncomment if you want to wipe users too

    console.log("Inserting init games...");
    await Lottery.insertMany(initialGames);

    console.log("✅ Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
};

seedDatabase();
