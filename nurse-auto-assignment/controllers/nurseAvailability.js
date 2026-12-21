import NurseAvailabilityService from "../services/nurseAvailability.js";

import Joi from "joi";

class AvailabilityController {

    async createAvailability(req, res, next) {

        const schema = Joi.object({
            dayOfWeek: Joi.number().integer().min(0).max(6).required(),
            startTime: Joi.string()
                .pattern(/^([01]\d|2[0-3]):[0-5]\d$/)
                .required(),

            endTime: Joi.string()
                .pattern(/^([01]\d|2[0-3]):[0-5]\d$/)
                .required(),

            slotDurationMinutes: Joi.number()
                .integer()
                .min(15)
                .default(60),

            isAvailable: Joi.boolean().default(true),
        }).custom((value, helpers) => {
            if (value.startTime >= value.endTime) {
                return helpers.error("any.invalid");
            }

            return value;
        }).messages({
            "any.invalid": "End time must be later than start time.",
        });

        try {

            const { error, value } = schema.validate(req.body);

            if (error) {
                return res.status(400).json({
                    success: false,
                    message: error.details[0].message,
                });

            }
            const nurse = await nurseModel.findOne({ userId: req.user.userId });

            if (!nurse) {
                return res.status(404).json({
                    success: false,
                    message: "Nurse profile not found.",
                })
            }

            if (nurse.status !== "APPROVED") {
                return res.status(403).json({
                    success: false,
                    message: "Only approved nurses can manage availability.",
                });
            }



            const result = await NurseAvailabilityService.createAvailability({
                ...value,
                nurseId: nurse._id,
            });

            return res.status(201).json({
                success: true,
                message: "Availability created successfully.",
                data: result,
            });


        } catch (error) {
            next(error);
        }


    }

    async getAvailability(req,res, next){

        try{

            const nurse = await nurseModel.findOne({ userId: req.user.userId });
            if(!nurse){
                return res.status(404).json({
                    success: false,
                    message: "Nurse profile not found.",
                });
            }

             const result = await NurseAvailabilityService.getMyAvailability(
                nurse._id
            );

            return res.status(200).json({
                success: true,
                message: "Availability retrieved successfully.",
                data: result,
            });


        }catch(error){
            next(error);
        }

    }

   
async updateAvailability(req, res, next) {

    const schema = Joi.object({
        dayOfWeek: Joi.number().integer().min(0).max(6),

        startTime: Joi.string()
            .pattern(this.timePattern),

        endTime: Joi.string()
            .pattern(this.timePattern),

        slotDurationMinutes: Joi.number()
            .integer()
            .min(15),

        isAvailable: Joi.boolean(),

    }).min(1)
    .custom((value, helpers) => {

        if (
            value.startTime &&
            value.endTime &&
            value.startTime >= value.endTime
        ) {
            return helpers.error("any.invalid", {
                message: "End time must be later than start time."
            });
        }

        return value;
    });

    try {

        const { availabilityId } = req.params;

        // 1. Validate availability ID
        if (!mongoose.isValidObjectId(availabilityId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid availability ID.",
            });
        }

        // 2. Validate request body
        const { error, value } = schema.validate(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        // 3. Find nurse
        const nurse = await nurseModel.findOne({
            userId: req.user.userId
        });

        if (!nurse) {
            return res.status(404).json({
                success: false,
                message: "Nurse profile not found.",
            });
        }

        // 4. Check whether availability belongs to this nurse
        const availability = await NurseAvailabilityService
            .getMyAvailability(nurse._id);

        const existing = availability.find(
            (item) => item._id.toString() === availabilityId
        );

        if (!existing) {
            return res.status(404).json({
                success: false,
                message: "Availability not found.",
            });
        }

        // 5. Update availability
        const result = await NurseAvailabilityService.updateAvailability(
            availabilityId,
            {
                ...value,
                nurseId: nurse._id,
            }
        );

        return res.status(200).json({
            success: true,
            message: "Availability updated successfully.",
            data: result,
        });

    } catch (error) {
        next(error);
    }
}



}

export default new AvailabilityController();