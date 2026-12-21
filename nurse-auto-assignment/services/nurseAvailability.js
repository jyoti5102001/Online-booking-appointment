
import nurseAvailabilityModel from "../models/nurseAvailability.js";

class NurseAvailabilityService {

    // Create nurse availability
    async createAvailability(data, nurseId) {
        return await nurseAvailabilityModel.create({
            ...data,
            nurseId,
        });
    }

    // Get all availability of a nurse
    async getMyAvailability(nurseId) {
        return await nurseAvailabilityModel.find({
            nurseId,
        });
    }

    // Update nurse availability
    async updateAvailability(availabilityId, updatedData) {

        return await nurseAvailabilityModel.findOneAndUpdate(
            {
                _id: availabilityId,
                nurseId: updatedData.nurseId,
            },
            {
                $set: updatedData,
            },
            {
                new: true,
                runValidators: true,
            }
        );
    }

}

export default new NurseAvailabilityService();
