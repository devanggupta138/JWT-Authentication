import nodemailer from "nodemailer";
import config from "./config.js";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth:{
        user: config.EMAIL_USER,
        pass: config.EMAIL_PASS
    }
})


export const sendEmail = async (to, subject, html) => {
    try {
        await transporter.sendMail({
            from: config.EMAIL_USER,
            to,
            subject,
            html
        });
    } catch (error) {
        throw error;
    }
};