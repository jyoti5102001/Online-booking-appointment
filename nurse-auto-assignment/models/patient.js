import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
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
        age: {
            type: Number,
            min: 1,
        }
    },
    {
        timestamps: true,
    }
);

const Patient = mongoose.model("patient", patientSchema);

export default Patient;
