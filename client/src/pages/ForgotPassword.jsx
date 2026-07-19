import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  forgotPassword,
  verifyResetOTP,
} from "../services/authService";
import "./ForgotPassword.css";

function ForgotPassword() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOTP = async (e) => {
    e.preventDefault();

    try {

      const data = await forgotPassword(email);

      console.log(data);

      setOtpSent(true);

    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    try {

      const data = await verifyResetOTP(email, otp);

      console.log(data);

      setOtp("");
      navigate("/reset-password");

    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const handleResendOTP = async () => {

    try {

      const data = await forgotPassword(email);

      console.log(data);

      alert("OTP sent successfully");

    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const handleChangeEmail = () => {
    setOtp("");
    setOtpSent(false);
  };

  return (
    <main className="forgotPage">

      <div className="forgot">

        <div className="txt">
          <h2>Forgot Password</h2>
          <p>
            Enter your registered email address to receive a verification code.
          </p>
        </div>

        <form onSubmit={otpSent ? handleVerifyOTP : handleSendOTP}>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            autoComplete="email"
            readOnly={otpSent}
            required
          />

          {otpSent && (
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="6-digit OTP"
              maxLength={6}
              required
            />
          )}

          {!otpSent ? (

            <button
              type="submit"
              className="sendBtn"
            >
              Send OTP
            </button>

          ) : (

            <>
              <button
                type="submit"
                className="verifyBtn"
              >
                Verify OTP
              </button>

              <div className="actionBtns">

                <button
                  type="button"
                  className="secondaryBtn"
                  onClick={handleResendOTP}
                >
                  Resend OTP
                </button>

                <button
                  type="button"
                  className="secondaryBtn"
                  onClick={handleChangeEmail}
                >
                  Change Email
                </button>

              </div>

            </>

          )}

        </form>

      </div>

    </main>
  );
}

export default ForgotPassword;