
import mongoose from "mongoose";

const nurseAvailabilitySchema = new mongoose.Schema(
    {
        nurseId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Nurse",
        },

        dayOfWeek: {
            type: Number,
            min: 0,
            max: 6,
        },

        startTime: {
            type: String,
        },

        endTime: {
            type: String,
        },

        slotDurationMinutes: {
            type: Number,
            default: 60,
        },

        isAvailable: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

const NurseAvailability = mongoose.model(
    "nurseAvailability",
    nurseAvailabilitySchema
);

export default NurseAvailability;
