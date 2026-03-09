import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth";
import lotteryRoutes from "./routes/lottery";
import ticketRoutes from "./routes/ticket";
import userRoutes from "./routes/user";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", message: "Server is running perfectly!" });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/lotteries", lotteryRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/users", userRoutes);

export default app;
