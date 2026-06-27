import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from './routes/authRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js'; // Adjust the path as needed
import serviceRoutes from './routes/serviceRoutes.js';
import patientRoutes from './routes/patientRoutes.js';
import userRoutes from './routes/userRoutes.js';
dotenv.config();

// 1. DEFINE 'app' FIRST
const app = express();

// 2. USE 'app' AFTER IT IS DEFINED
app.use(express.json());
app.use(cors());


app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/users', userRoutes);
// 3. YOUR TEST ROUTE (Now it will work because 'app' exists)
app.get("/test", (req, res) => {
  res.send("✅ Backend is working perfectly!");
});

// 4. DATABASE CONNECTION
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("🏁 Connected to cloud MongoDB database cluster.");
    app.listen(5000, () => console.log(`🚀 Gateway listening on port 5000`));
  })
  .catch((err) => console.error("CRITICAL: Database handshake error:", err));
