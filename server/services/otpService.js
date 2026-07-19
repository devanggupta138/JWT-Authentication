import OTP from "../models/otpSchema.js";
import { sendEmail } from "../config/mail.js";
import generateOTP from "../utils/generateOTP.js";
import verificationEmail  from "../templates/verificationEmail .js";
import forgotPasswordEmail from "../templates/forgotPasswordEmail.js";

export default async function sendVerificationOTP(user, type){
    const otp = generateOTP();
    await OTP.deleteOne({ email: user.email });
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    await OTP.create({
        email: user.email,
        otp,
        type,
        expiresAt
    });

    let emailTemplate;
    if (type === "email_verification") {
        emailTemplate = verificationEmail(user.username, otp);
    } else if (type === "password_reset") {
        emailTemplate = forgotPasswordEmail(user.username, otp);
    }

    try{
        await sendEmail(user.email, emailTemplate.subject, emailTemplate.html);
    }catch (error) {
        throw error;
    }
}