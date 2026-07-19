const resetPasswordEmail = (username) => {
    return {
        subject: "Password Reset Successfully",
        html: `<p>Hi ${username},</p>
            <p>Your password has been reset successfully. If you did not perform this action, please contact our support team immediately.</p>
            <p>Thank you for using our service!</p>`
    };
}
export default resetPasswordEmail;