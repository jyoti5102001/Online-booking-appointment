
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            trim: true,
        },

        email: {
            type: String,
            unique: true,
            lowercase: true,
            trim: true,
        },

        phoneNumber: {
            type: String,
            unique: true,
            trim: true,
        },

        password: {
            type: String,
            minlength: 6,
        },

        role: {
            type: String,
            enum: ["admin", "nurse", "patient"],
            default: "patient",
        },

        isActive: {
            type: Boolean,
            default: true,
        },

        isVerified: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

const User = mongoose.model("user", userSchema);

export default User;
