import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  sendVerificationOTP,
  verifyEmail,
} from "../services/authService";
import "./VerifyEmail.css";

function VerifyEmail() {

  const location = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState(location.state?.email || "");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(!!location.state?.email);

  const handleSendOTP = async (e) => {
    e.preventDefault();

    try {

      const data = await sendVerificationOTP(email);

      console.log(data);

      setOtpSent(true);

    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const handleVerifyEmail = async (e) => {
    e.preventDefault();

    try {

      const data = await verifyEmail(email, otp);

      console.log(data);

      alert("Email verified successfully");

      navigate("/login");

    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const handleResendOTP = async () => {

    try {

      const data = await sendVerificationOTP(email);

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
    <main className="verifyPage">

      <div className="verify">

        <div className="txt">
          <h2>Verify Your Email</h2>
          <p>
            Verify your email address to activate your account.
          </p>
        </div>

        <form onSubmit={otpSent ? handleVerifyEmail : handleSendOTP}>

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
                Verify Email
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

        <div className="extra">
          <p>
            Already verified?{" "}
            <Link
              className="loginLink"
              to="/login"
            >
              Log In
            </Link>
          </p>
        </div>

      </div>

    </main>
  );
}

export default VerifyEmail;