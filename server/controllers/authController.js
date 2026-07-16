import bcrypt from 'bcrypt'
import config from '../config/config.js'
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import OTP from "../models/otpSchema.js";
import nodemailer from "nodemailer";
import generateOTP from "../utils/generateOTP.js";
import { sendEmail } from "../config/mail.js";
import sendVerificationOTP from "../services/otpService.js";


export const signup = async(req, res) => {
    try{
        const { username, email, password } = req.body;
        const existingUser = await User.findOne({
            $or: [{ username }, { email }]
        });

        if(existingUser){
            if(existingUser.username === username){
                return res.status(409).json({
                    message: "Username already exists"
                });
            }
            else if(existingUser.email === email){
                return res.status(409).json({
                    message: "Email already exists"
                });
            }
        }
        
        
        const hashedPassword = await bcrypt.hash(password, 12);
        const newUser = await User.create({
            username,
            email,
            password: hashedPassword,
        });
        
        await sendVerificationOTP(newUser);

        return res.status(201).json({
            message: "Account created. Please verify your email."
        });

    }catch(error){
        console.error("Signup failed:", error.message);
        return res.status(500).json({
            message: "Failed to create account"
        });
    }
};


export const login = async (req, res) => {
    try{
        const { identifier, password } = req.body;
        if (!identifier || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({
            $or: [
                { username: identifier },
                { email: identifier }
            ]
        });

        if (!existingUser) {
            return res.status(404).json({
                message: "Invalid credentials"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            existingUser.password
        );

        if(!isMatch){
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }

        if (!existingUser.isVerified) {
            return res.status(403).json({
                message: "Please verify your email.",
                requiresVerification: true
            });
        }

        const token = jwt.sign(
            {
                id: existingUser._id
            },
            config.JWT_SECRET,
            {
                expiresIn: "10m"
            }
        );
        
        return res.status(200).json({
            message: "Login successful",
            token
        });

    }catch(error){
        console.log(error);
        return res.status(500).send("Internal Server Error");
    }
};


export const profile = async (req, res) => {
    try {
        const id = req.user.id;

        const user = await User.findById(id).select("username email");

        if(!user){
            return res.status(404).json({
                message : "User not found"
            })
        }

        return res.status(200).json(user);

    } catch (error) {
        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

export const verifyEmail = async (req, res) => {
    try {
        const { email, otp } = req.body;
        if(!email || !otp){
            return res.status(400).json({
                message: "Email and OTP are required"
            });
        }

        const user = await User.findOne({ email});
        if (!user) {
            return res.status(404).json({
                message: "User not found for the provided email"
            });
        }

        if(user.isVerified){
            return res.status(400).json({
                message: "Email is already verified"
            });
        }

        const existingOTP = await OTP.findOne({ email });
        if(!existingOTP){
            return res.status(400).json({
                message: "Invalid or expired OTP"
            });
        }
        
        if(existingOTP.expiresAt < new Date()){
            return res.status(400).json({
                message: "Invalid or expired OTP"
            });
        }
        if(existingOTP.otp !== otp){
            return res.status(400).json({
                message: "Invalid OTP"
            });
        }

        user.isVerified = true;
        await user.save();

        await existingOTP.deleteOne();

        return res.status(200).json({
            message: "Email verified successfully"
        });

    }catch(error){
        console.error("Email verification failed:", error.message);
        return res.status(500).json({
            message: "Failed to verify email"
        });
    }
}

export const resendVerificationOTP = async (req, res) => {
    try {
        const { email} = req.body;
        if(!email){
            return res.status(400).json({
                message: "Email is required"
            });
        }

        const user = await User.findOne({ email});
        if (!user) {
            return res.status(404).json({
                message: "User not found for the provided email"
            });
        }

        if(user.isVerified){
            return res.status(403).json({
                message: "Email is already verified"
            });
        }
        
        await sendVerificationOTP(user);

        return res.status(200).json({
            message: "Verification email sent successfully"
        });

    }catch(error){
        console.error("Resend verification email failed:", error.message);
        return res.status(500).json({
            message: "Failed to resend verification email"
        });
    }
}