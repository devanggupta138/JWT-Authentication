const forgotPasswordEmail = (username,otp) => {
  return {
    subject: "Password Reset Request",
    html: `<p>Hi ${username},</p>
        <p>You have requested to reset your password. Please use the following OTP to reset your password:</p>
        <h2>${otp}</h2>
        <p>If you did not request this, please ignore this email.</p>`

  };
};
export default forgotPasswordEmail;