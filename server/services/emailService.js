import { sendEmail } from "../config/mail.js";
import resetPasswordEmail from "../templates/resetPasswordEmail.js";

export default async function sendResetPasswordEmail(user) {
    const emailTemplate = resetPasswordEmail(user.username);
    await sendEmail(user.email, emailTemplate.subject, emailTemplate.html);
}