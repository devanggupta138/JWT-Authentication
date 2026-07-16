import OTP from "../models/otpSchema.js";
import { sendEmail } from "../config/mail.js";
import generateOTP from "../utils/generateOTP.js";
import verificationEmail  from "../templates/verificationEmail .js";

export default async function sendVerificationOTP(user){
    const otp = generateOTP();
    await OTP.deleteOne({ email: user.email });
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    await OTP.create({
        email: user.email,
        otp,
        expiresAt
    });

    const { subject, html } = verificationEmail(user.username, otp);
    try{
        await sendEmail(user.email, subject, html);
    }catch (error) {
        throw error;
    }
}