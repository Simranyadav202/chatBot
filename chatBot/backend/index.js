import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import chatBotRoutes from './routes/chatbot.route.js';
import authRoutes from './routes/auth.route.js';

dotenv.config();

const app = express(); // ✅ Must come before app.use()

const port = process.env.PORT || 4002;

// ✅ Middleware
app.use(express.json());
app.use(cors());

// ✅ Routes
app.use("/api/auth", authRoutes); // moved below app creation
app.use("/bot/v1", chatBotRoutes);

// ✅ Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.log("Error connecting to MongoDB:", error);
  });

// ✅ Server Start
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
