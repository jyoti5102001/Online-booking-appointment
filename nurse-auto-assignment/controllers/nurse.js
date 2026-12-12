

import Joi from "joi";
import mongoose from "mongoose";

import {
    createNurseProfileService,
    getNurseProfileService,
    getAllNursesService,
    getPendingNursesService,
    updateNurseStatusService,
    getNurseDetailByIdService,
} from "../services/nurse.js";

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

// 1. Create Nurse Profile
export const createNurseProfile = async (req, res, next) => {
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

        const nurse = await createNurseProfileService(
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
};

// 2. Get Logged-in Nurse Profile
export const getNurseProfile = async (req, res, next) => {
    try {
        const nurse = await getNurseProfileService(req.user.userId);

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
};

// 3. Get All Nurses
export const getAllNurses = async (req, res, next) => {
    try {
        const result = await getAllNursesService();

        return res.status(200).json({
            success: true,
            message: "Nurse list retrieved successfully.",
            data: result,
        });

    } catch (error) {
        next(error);
    }
};

// 4. Get Pending Nurses
export const getPendingNurses = async (req, res, next) => {
    try {
        const result = await getPendingNursesService();

        return res.status(200).json({
            success: true,
            message: "Pending nurse list retrieved successfully.",
            data: result,
        });

    } catch (error) {
        next(error);
    }
};

// 5. Update Nurse Status
export const updateNurseStatus = async (req, res, next) => {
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

        const result = await updateNurseStatusService(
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
};

// 6. Get Nurse Details By ID
export const getNurseDetailById = async (req, res, next) => {
    try {
        const { nurseId } = req.params;

        if (!mongoose.isValidObjectId(nurseId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid nurse ID.",
            });
        }

        const result = await getNurseDetailByIdService(nurseId);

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
};
