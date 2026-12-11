import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import healthRoutes from "./routes/healthRoutes.js";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import nurseRoutes from "./routes/nurseRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// Routes

app.use("/api/auth", authRoutes);
app.use("/api/nurses", nurseRoutes);
app.use("/api/health", healthRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();