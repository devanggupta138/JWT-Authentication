import bcrypt from 'bcrypt'
import config from '../config/config.js'
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import OTP from "../models/otpSchema.js";
import nodemailer from "nodemailer";
import generateOTP from "../utils/generateOTP.js";
import { sendEmail } from "../config/mail.js";
import sendVerificationOTP from "../services/otpService.js";
import sendResetPasswordEmail from "../services/emailService.js";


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
        
        await sendVerificationOTP(newUser, "email_verification");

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
                id: existingUser._id,
                purpose: "AUTHENTICATION"
            },
            config.JWT_SECRET,
            {
                expiresIn: "10m"
            }
        );
        
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        return res.status(200).json({
            message: "Login successful"
        });
        
    }catch(error){
        console.log(error);
        return res.status(500).send("Internal Server Error");
    }
};

export const logout = (req, res) => {

    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
    });

    return res.status(200).json({
        message: "Logged out successfully"
    });

};

export const profile = async (req, res) => {
    try {
        if (req.user.purpose !== "AUTHENTICATION") {
            return res.status(403).json({
                message: "Unauthorized access. Please log in to view your profile."
            });
        }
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

        const existingOTP = await OTP.findOne({ email, type: "email_verification" });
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
        
        await sendVerificationOTP(user, "email_verification");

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

export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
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

        if(!user.isVerified){
            return res.status(403).json({
                message: "Please verify your email first to change the password"
            });
        }

        await sendVerificationOTP(user, "password_reset");

        return res.status(200).json({
            message: "Password reset email sent successfully"
        });
    }catch(error){
        console.error("Forgot password failed:", error.message);
        return res.status(500).json({
            message: "Failed to send password reset email"
        });
    }
}

export const verifyResetOtp = async (req, res) => {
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

        const existingOTP = await OTP.findOne({ email, type: "password_reset" });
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

        await existingOTP.deleteOne();
        const token = jwt.sign(
            {
                id: user._id,
                purpose: "PASSWORD_RESET"
            },
            config.JWT_SECRET,
            {
                expiresIn: "5m"
            }
        );

        res.cookie("resetToken", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 10 * 60 * 1000,
        });

        return res.status(200).json({
            message: "OTP verified successfully",
        });

    }catch(error){
        console.error("OTP verification failed:", error.message);
        return res.status(500).json({
            message: "Failed to verify OTP"
        });
    }
}

export const resetPassword = async (req, res) => {
    try {
        const { newPassword } = req.body;
        if(!newPassword){
            return res.status(400).json({
                message: "New password is required"
            });
        }
        const { id, purpose } = req.user;
        if (purpose !== "PASSWORD_RESET") {
            return res.status(403).json({
                message: "Unauthorized access. Please verify your OTP to reset your password."
            });
        }

        const user = await User.findById(id);

        if(!user){
            return res.status(404).json({
                message : "User not found"
            })
        }
        const isSame = await bcrypt.compare(newPassword, user.password);

        if (isSame) {
            return res.status(400).json({
                message: "New password must be different from the current password"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 12);
        user.password = hashedPassword;
        await user.save();

        await sendResetPasswordEmail(user);

        return res.status(200).json({
            message: "Password reset successfully"
        });
    }catch(error){
        console.error("Password reset failed:", error.message);
        return res.status(500).json({
            message: "Failed to reset password"
        });
    }

}