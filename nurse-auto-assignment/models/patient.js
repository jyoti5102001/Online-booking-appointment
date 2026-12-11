
import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },

        name: {
            type: String,
            trim: true,
        },

        age: {
            type: Number,
            min: 1,
        },

        gender: {
            type: String,
            enum: ["male", "female", "other"],
        },

        address: {
            type: String,
            trim: true,
        },

        medicalHistory: {
            type: String,
            trim: true,
        },
    },
    {
        timestamps: true,
    }
);

const Patient = mongoose.model("patient", patientSchema);

export default Patient;
