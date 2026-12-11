import Joi from "joi";

import nurseModel from "../models/nurse.js";
import userModel from "../models/user.js";


const SERVICE_TYPES = ["HOME_NURSING",
    "POSTNATAL_CARE",
    "PATIENT_CARE",
    "INJECTION",
    "IV_DRIP",
    "WOUND_DRESSING",
    "POST_SURGERY_CARE",
    "ELDERLY_CARE",
    "NEWBORN_CARE",
];

export const createNurseProfile = async (req, res, next) => {
    const nurseSchema = Joi.object({
        serviceTypes: Joi.array().items(Joi.string().valid(...SERVICE_TYPES)).required(),

        experience: Joi.number().min(0).required(),
        qualifications: Joi.string().required(),
        registrationNumber: Joi.string().required(),
        address: Joi.string().required(),
        city: Joi.string().required(),
        pincode: Joi.string().required(),
    });

    try {

        const { error, value } = nurseSchema.validate(req.body);
        if (error) {
            return res.status(400).json({ error: error.details[0].message });
        }

        const existingNurse = await nurseModel.findOne({ userId: req.user.id });

        if (existingNurse) {
            return res.status(409).json({
                success: false,
                message: "Nurse profile already exists for this user.",
            })
        }

        const nurse = await nurseModel.create({
            ...value,
            userId: req.user.userId,
            status: "PENDING",
        });

        return res.status(201).json({
            success: true,
            message: "Nurse profile created successfully.",
            data: nurse,
        });

    } catch (error) {
        next(error);

    }
}

export const getNurseProfile = async (req, res, next) => {

    try {
        const nurse = await nurseModel.findOne({ userId: req.user.userId }).populate("userId", "name email phoneNumber");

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
        console.error("Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error.",
            error: error.message,
        });

    }
}

export const getAllNurses = async (req, res, next) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Only admin can see the nurse list.",
            });
        }

        const result = await nurseModel
            .find({})
            .populate("userId", "fullName email phoneNumber");   // ✅ explicit fields, no password

        return res.status(200).json({
            success: true,
            message: "Nurse list retrieved successfully.",
            data: result,
        });
    } catch (error) {
        next(error);   // ✅ central handler, no leak
    }
};

export const getPendingNurses = async (req, res, next) => {
    try {

        const result = await nurseModel.find({ status: "PENDING" }).populate("userId", " fullName email phoneNumber ");

        return res.status(200).json({
            success: true,
            message: "Pending Nurse list retrieved successfully",
            data: result,
        })

    } catch (error) {
        next(error);
    }
}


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
        const { error, value } = updateNurseStatusSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        const { nurseId } = req.params;
        const { status, rejectionReason } = value;

        let updateData = {};

        if (status === "APPROVED") {
            updateData = {
                status: "APPROVED",
                rejectionReason: null,
            };
        } else {
            updateData = {
                status: "REJECTED",
                rejectionReason: rejectionReason,
                isAvailable: false,
            };
        }

        const result = await nurseModel.findOneAndUpdate(
            { _id: nurseId },
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Nurse not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: `Nurse ${status.toLowerCase()} successfully.`,
            data: result,
        });

    } catch (error) {
        next(error);
    }
};

export const getNurseDetailById = async (req, res, next ) => {
    try{

        const { nurseId } = req.params;
        const result = await nurseModel.findOne({_id: nurseId});

        if(!result){
            return res.status(404).json({
                success: false,
                message : "nurse not found",
            })
        }

        return res.status(200).json({
            success: true,
            message : "Nurse detail found Successfully",
            data: result,

        })

    }catch(error){
        next(error);
    }
}