import mongoose, { Schema, Document } from "mongoose";

export interface ILottery extends Document {
  title: string;
  totalPrize: number;
  slotCount: number;
  slotPrice: number;
  slotsLeft: number;
  drawDate?: Date;
  status: "active" | "completed" | "cancelled";
  winningNumber?: string;
  type: "public" | "private";
  createdBy?: mongoose.Types.ObjectId;
  inviteCode?: string;
  invitePassword?: string;
  createdAt: Date;
  updatedAt: Date;
}

const LotterySchema = new Schema(
  {
    title: { type: String, required: true },
    totalPrize: { type: Number, required: true },
    slotCount: { type: Number, required: true },
    slotPrice: { type: Number, required: true },
    slotsLeft: { type: Number, required: true },
    drawDate: { type: Date },
    status: {
      type: String,
      enum: ["active", "completed", "cancelled"],
      default: "active",
    },
    winningNumber: { type: String },
    type: {
      type: String,
      enum: ["public", "private"],
      default: "public",
    },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
    inviteCode: { type: String, unique: true, sparse: true },
    invitePassword: { type: String },
  },
  { timestamps: true }
);

export const Lottery = mongoose.model<ILottery>("Lottery", LotterySchema);
