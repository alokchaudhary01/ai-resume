import userModel from "../models/user.model.js";
import bcrypt from "bcrypt";

export async function registerController(req, res) {

    const { userName, email, password } = req.body;

    if (!userName || !email || !password) {
        return res.status(400).json({
            message: "UserName, email and password are required"
        });
    }

    try {

        const duplicateEmail = await userModel.findOne({ email });

        if (duplicateEmail) {
            return res.status(400).json({
                message: "Account already exists with this email"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            userName,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            message: "User registered successfully",
            user
        });

    } catch (err) {
        return res.status(500).json({
            message: "Internal server error",
            error: err.message
        });
    }
}