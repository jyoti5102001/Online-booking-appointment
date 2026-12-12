
import nurseModel from "../models/nurse.js";

// Create nurse profile
export const createNurseProfileService = async (userId, nurseData) => {
    const existingNurse = await nurseModel.findOne({ userId });

    if (existingNurse) {
        return null;
    }

    return await nurseModel.create({
        ...nurseData,
        userId,
        status: "PENDING",
    });
};

// Get logged-in nurse profile
export const getNurseProfileService = async (userId) => {
    return await nurseModel
        .findOne({ userId })
        .populate("userId", "name email phoneNumber");
};

// Get all nurses
export const getAllNursesService = async () => {
    return await nurseModel
        .find({})
        .populate("userId", "name email phoneNumber");
};

// Get pending nurses
export const getPendingNursesService = async () => {
    return await nurseModel
        .find({ status: "PENDING" })
        .populate("userId", "name email phoneNumber");
};

// Update nurse status
export const updateNurseStatusService = async (
    nurseId,
    status,
    rejectionReason
) => {
    let updateData = {};

    if (status === "APPROVED") {
        updateData = {
            status: "APPROVED",
            rejectionReason: null,
        };
    } else {
        updateData = {
            status: "REJECTED",
            rejectionReason,
            isAvailable: false,
        };
    }

    return await nurseModel.findByIdAndUpdate(
        nurseId,
        { $set: updateData },
        { new: true, runValidators: true }
    );
};

// Get nurse details by ID
export const getNurseDetailByIdService = async (nurseId) => {
    return await nurseModel
        .findById(nurseId)
        .populate("userId", "name email phoneNumber");
};
