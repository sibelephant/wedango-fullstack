import mongoose, { Schema, Document } from "mongoose";

export interface ITicket extends Document {
  user: mongoose.Types.ObjectId;
  lottery: mongoose.Types.ObjectId;
  ticketNumber: string;
  status: "active" | "won" | "lost";
  createdAt: Date;
  updatedAt: Date;
}

const TicketSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    lottery: { type: Schema.Types.ObjectId, ref: "Lottery", required: true },
    ticketNumber: { type: String, required: true },
    status: {
      type: String,
      enum: ["active", "won", "lost"],
      default: "active",
    },
  },
  { timestamps: true }
);

export const Ticket = mongoose.model<ITicket>("Ticket", TicketSchema);
