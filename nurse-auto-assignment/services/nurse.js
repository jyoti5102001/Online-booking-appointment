
import nurseModel from "../models/nurse.js";

class NurseService {

    // Create nurse profile
    async createNurseProfile(userId, nurseData) {
        const existingNurse = await nurseModel.findOne({ userId });

        if (existingNurse) {
            return null;
        }

        return await nurseModel.create({
            ...nurseData,
            userId,
            status: "PENDING",
        });
    }

    // Get logged-in nurse profile
    async getNurseProfile(userId) {
        return await nurseModel
            .findOne({ userId })
            .populate("userId", "name email phoneNumber");
    }

    // Get all nurses
    async getAllNurses() {
        return await nurseModel
            .find({})
            .populate("userId", "name email phoneNumber");
    }

    // Get pending nurses
    async getPendingNurses() {
        return await nurseModel
            .find({ status: "PENDING" })
            .populate("userId", "name email phoneNumber");
    }

    // Update nurse status
    async updateNurseStatus(nurseId, status, rejectionReason) {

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
    }

    // Get nurse details by ID
    async getNurseDetailById(nurseId) {
        return await nurseModel
            .findById(nurseId)
            .populate("userId", "name email phoneNumber");
    }
}

export default new NurseService();