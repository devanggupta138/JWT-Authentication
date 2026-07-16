const verificationEmail = (username, otp) => {
    return {
        subject: "Verify Your Email",
        html: `<p>Hello ${username},</p>
                    <p>Your verification code is:</p>
                    <h1>${otp}</h1>
                    <p>This OTP is valid for 5 minutes.</p>
                    <p>If you didn't request this, please ignore this email.</p>`
    };
};

export default verificationEmail;