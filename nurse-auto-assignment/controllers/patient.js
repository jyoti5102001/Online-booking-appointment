import patientServices from "../services/patient.js";

import Joi from "joi";

class patientController {

    createPatientProfile = async (req, res, next) => {
        try {

            const schema = Joi.object({
                age: Joi.number().integer().min(1).required(),
                gender: Joi.string()
                    .valid("male", "female", "other")
                    .required(),
                address: Joi.string().trim().required(),
                medicalHistory: Joi.string()
                    .trim()
                    .allow("")
                    .optional(),
            });

            const { error, value } = schema.validate(req.body);

            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details[0].message,
                });
            }

            // Check whether patient profile already exists
            const existingPatient =
                await PatientService.getPatientProfile(req.user.userId);

            if (existingPatient) {
                return res.status(409).json({
                    success: false,
                    message: "Patient profile already exists.",
                });
            }

            // Create patient profile
            const patient = await PatientService.createPatientProfile(
                req.user.userId,
                value
            );

            return res.status(201).json({
                success: true,
                message: "Patient profile created successfully.",
                data: patient,
            });

        } catch (error) {
            next(error);
        }
    };


    // Get logged-in patient profile
    getPatientProfile = async (req, res, next) => {
        try {

            const patient = await patientServices.getPatientProfile(
                req.user.userId
            );

            if (!patient) {
                return res.status(404).json({
                    success: false,
                    message: "Patient profile not found.",
                });
            }

            return res.status(200).json({
                success: true,
                message: "Patient profile retrieved successfully.",
                data: patient,
            });

        } catch (error) {
            next(error);
        }
    };


    updatePatientProfile = async (req, res, next) => {
        try {

            const schema = Joi.object({
                age: Joi.number().integer().min(1).optional(),
                gender: Joi.string()
                    .valid("male", "female", "other")
                    .optional(),
                address: Joi.string().trim().optional(),
                medicalHistory: Joi.string()
                    .trim()
                    .allow("")
                    .optional(),
            }).min(1);

            const { error, value } = schema.validate(req.body);

            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details[0].message,
                });
            }

            // Check whether patient profile exists
            const patient = await patientServices.getPatientProfile(
                req.user.userId
            );

            if (!patient) {
                return res.status(404).json({
                    success: false,
                    message: "Patient not found.",
                });
            }

            // Update patient profile
            const result = await patientServices.updatePatientProfile(
                req.user.userId,
                value
            );

            return res.status(200).json({
                success: true,
                message: "Patient profile updated successfully.",
                data: result,
            });

        } catch (error) {
            next(error);
        }
    };




}

export default new patientController();