
import Joi from "joi";
import mongoose from "mongoose";
import nurseService from "../services/nurse.js";

const SERVICE_TYPES = [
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

class NurseController {

    // 1. Create Nurse Profile
    async createNurseProfile(req, res, next) {

        const nurseSchema = Joi.object({
            serviceTypes: Joi.array()
                .items(Joi.string().valid(...SERVICE_TYPES))
                .min(1)
                .required(),

            experience: Joi.number().min(0).required(),
            qualifications: Joi.string().trim().required(),
            registrationNumber: Joi.string().trim().required(),
            address: Joi.string().trim().required(),
            city: Joi.string().trim().required(),
            pincode: Joi.string().trim().required(),
        });

        try {
            const { error, value } = nurseSchema.validate(req.body);

            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details[0].message,
                });
            }

            const nurse = await nurseService.createNurseProfile(
                req.user.userId,
                value
            );

            if (!nurse) {
                return res.status(409).json({
                    success: false,
                    message: "Nurse profile already exists for this user.",
                });
            }

            return res.status(201).json({
                success: true,
                message: "Nurse profile created successfully.",
                data: nurse,
            });

        } catch (error) {
            next(error);
        }
    }

    // 2. Get Logged-in Nurse Profile
    async getNurseProfile(req, res, next) {
        try {
            const nurse = await nurseService.getNurseProfile(
                req.user.userId
            );

            if (!nurse) {
                return res.status(404).json({
                    success: false,
                    message: "Nurse profile not found.",
                });
            }

            return res.status(200).json({
                success: true,
                message: "Nurse profile retrieved successfully.",
                data: nurse,
            });

        } catch (error) {
            next(error);
        }
    }

    // 3. Get All Nurses
    async getAllNurses(req, res, next) {
        try {
            const result = await nurseService.getAllNurses();

            return res.status(200).json({
                success: true,
                message: "Nurse list retrieved successfully.",
                data: result,
            });

        } catch (error) {
            next(error);
        }
    }

    // 4. Get Pending Nurses
    async getPendingNurses(req, res, next) {
        try {
            const result = await nurseService.getPendingNurses();

            return res.status(200).json({
                success: true,
                message: "Pending nurse list retrieved successfully.",
                data: result,
            });

        } catch (error) {
            next(error);
        }
    }

    // 5. Update Nurse Status
    async updateNurseStatus(req, res, next) {

        const updateNurseStatusSchema = Joi.object({
            status: Joi.string()
                .valid("APPROVED", "REJECTED")
                .required(),

            rejectionReason: Joi.when("status", {
                is: "REJECTED",
                then: Joi.string().trim().required(),
                otherwise: Joi.forbidden(),
            }),
        });

        try {
            const { error, value } =
                updateNurseStatusSchema.validate(req.body);

            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details[0].message,
                });
            }

            const { nurseId } = req.params;

            if (!mongoose.isValidObjectId(nurseId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid nurse ID.",
                });
            }

            const result = await nurseService.updateNurseStatus(
                nurseId,
                value.status,
                value.rejectionReason
            );

            if (!result) {
                return res.status(404).json({
                    success: false,
                    message: "Nurse not found.",
                });
            }

            return res.status(200).json({
                success: true,
                message: `Nurse ${value.status.toLowerCase()} successfully.`,
                data: result,
            });

        } catch (error) {
            next(error);
        }
    }

    // 6. Get Nurse Details By ID
    async getNurseDetailById(req, res, next) {
        try {
            const { nurseId } = req.params;

            if (!mongoose.isValidObjectId(nurseId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid nurse ID.",
                });
            }

            const result = await nurseService.getNurseDetailById(nurseId);

            if (!result) {
                return res.status(404).json({
                    success: false,
                    message: "Nurse not found.",
                });
            }

            return res.status(200).json({
                success: true,
                message: "Nurse details retrieved successfully.",
                data: result,
            });

        } catch (error) {
            next(error);
        }
    }
}

export default new NurseController();