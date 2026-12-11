import Joi from "joi";

import bcrypt from "bcryptjs";

import UserModel  from "../models/user.js";
import jwt from "jsonwebtoken";


export const registerUser = async (req, res, next) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        email: Joi.string().email().required(),
        phoneNumber: Joi.string().required(),
        password: Joi.string().min(6).required(),
        role: Joi.string().valid("admin", "nurse", "patient").required(),
    });

    try {

        const { error, value } = schema.validate(req.body);
        if (error) {
            return res.status(400).json({ error: error.details[0].message });
        }

        const { name, email, phoneNumber, password, role } = value;

        const existingUser = await UserModel.findOne({
            $or: [{ email: value.email }, { phoneNumber: value.phoneNumber }],
        });

        if (existingUser) {
            return res.status(400).json({ error: "Email or phone number already exists." });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await UserModel.create({
            name,
            email,
            phoneNumber,
            password: hashedPassword,
            role,
        });

        return res.status(201).json({ message: "User registered successfully", user });



    } catch (error) {
        next(error);
    }
}

export const loginUser = async (req, res, next) => {

    const loginSchema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
    });
    try {

        const { error, value } = loginSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message,
            });
        }

        const { email, password } = value;

        // Step 2: Find user by email
        const user = await UserModel.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Step 3: Check whether account is active
        if (!user.isActive) {
            return res.status(403).json({
                success: false,
                message: "Your account is inactive",
            });
        }

        // Step 4: Compare password
        const isPasswordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Step 5: Generate JWT token
        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );

        // Step 6: Send response
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                phoneNumber: user.phoneNumber,
                role: user.role,
            },
        });

    } catch (error) {
        next(error);
    }
}