import patientModel from "../models/patient.js";

class patientServices {

    async createPatientProfile(userId, data) {
        return await patientModel.create({
            userId,
            ...data,
        });
    }

    // Get patient profile using User ID
    async getPatientProfile(userId) {
        return await patientModel.findOne({
            userId,
        }).populate("userId", "name email phoneNumber");
    }
    async updatePatientProfile(userId, data) {
    return await patientModel.findOneAndUpdate(
        {
            userId: userId,
        },
        {
            $set: data,
        },
        {
            new: true,
            runValidators: true,
        }
    ).populate("userId", "name email phoneNumber");
}


}

export default new patientServices();