
import mongoose from "mongoose";

const NURSE_SERVICE_TYPES = [
    "HOME_NURSING",
    "POSTNATAL_CARE",
    "PATIENT_CARE",
    "INJECTION",
    "IV_DRIP",
    "WOUND_DRESSING",
    "POST_SURGERY_CARE",
    "ELDERLY_CARE",
    "NEWBORN_CARE",
];

const nurseSchema = new mongoose.Schema(
    {
        // Basic information
        name: {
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

        // Nurse services
        serviceTypes: {
            type: [String],
            enum: NURSE_SERVICE_TYPES,
            validate: {
                validator: (value) => value.length > 0,
                message: "At least one service type is required.",
            },
        },

        // Professional information
        experience: {
            type: Number,
            min: 0,
        },

        qualification: {
            type: [String],
        },

        registrationNumber: {
            type: String,
            trim: true,
            unique: true,
            sparse: true,
        },

        // Nurse approval
        status: {
            type: String,
            enum: ["PENDING", "APPROVED", "REJECTED"],
            default: "PENDING",
        },

        rejectionReason: {
            type: String,
            trim: true,
            default: null,
        },

        // Availability
        isAvailable: {
            type: Boolean,
            default: true,
        },

        // Location
        address: {
            type: String,
            trim: true,
        },

        city: {
            type: String,
            trim: true,
        },

        pincode: {
            type: String,
            trim: true,
        },

        // Ratings
        averageRating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },

        totalReviews: {
            type: Number,
            default: 0,
            min: 0,
        },
    },
    {
        timestamps: true,
    }
);

const Nurse = mongoose.model("Nurse", nurseSchema);

export default Nurse;
