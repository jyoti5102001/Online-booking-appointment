import { string } from "joi";
import mongoose from "mongoose";

const nurseLeaveSchema = new mongoose.Schema(
    {
        nurseId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "nurse",
        },

        leaveDate: {
            type: Date,
        },

        reason: {
            type: String,
            trim: true,
        },

        status: {
            type: String,
            enum: ["PENDING", "APPROVED", "REJECTED"],
            default: "PENDING",

        },

        rejectedReason: {
            type: String,
            trim: true,
            default: null,
        }

    },

    { timestamps: true }
);

const NurseLeave = mongoose.model("nurseleave", nurseLeaveSchema);

export default NurseLeave;