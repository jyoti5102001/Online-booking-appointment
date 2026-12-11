
import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
    {
        patientId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Patient",
        },

        nurseId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "nurse",
            default: null,
        },

        bookingDate: {
            type: Date,
        },

        startTime: {
            type: String,
        },

        endTime: {
            type: String,
        },

        serviceType: {
            type: String,
            enum: [
                "HOME_NURSING",
                "INJECTION",
                "IV_DRIP",
                "WOUND_DRESSING",
                "POST_SURGERY_CARE",
                "ELDERLY_CARE",
                "NEWBORN_CARE",
            ],
        },

        durationHours: {
            type: Number,
        },

        address: {
            type: String,
            trim: true,
        },

        status: {
            type: String,
            enum: [
                "PENDING",
                "ASSIGNED",
                "CONFIRMED",
                "IN_PROGRESS",
                "COMPLETED",
                "CANCELLED",
                "REJECTED",
            ],
            default: "PENDING",
        },

        assignmentStatus: {
            type: String,
            enum: [
                "NOT_ASSIGNED",
                "ASSIGNED",
                "FAILED",
                "REASSIGNMENT_REQUIRED",
            ],
            default: "NOT_ASSIGNED",
        },

        assignedAt: {
            type: Date,
            default: null,
        },

        rejectionReason: {
            type: String,
            trim: true,
        },

        cancellationReason: {
            type: String,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

const Booking = mongoose.model("booking", bookingSchema);

export default Booking;
