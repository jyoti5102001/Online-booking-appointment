import jwt from "jsonwebtoken";

import userModel from "../models/user.js";

export const authMiddleware = async (req, res, next) => {
    try{
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. No token provided.",
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await userModel.findById(decoded.userId).select("-password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: " User not found. Please login again.",
            });
        }

        if (!user.isActive) {
            return res.status(403).json({
                success: false,
                message: "Your account is inactive. Please contact support.",
            });
        }

        req.user = {
            userId: user._id,
            role: user.role,
        }

        next();
            

    }catch (error) {
        console.error("Authentication error:", error.message);

        if(
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError"
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token. Please login again.",
            });
        }
        
        return res.status(500).json({
            success: false,
            message: "internal server error",
        });
    }
}