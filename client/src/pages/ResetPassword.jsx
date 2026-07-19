import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { resetPassword } from "../services/authService";
import "./ResetPassword.css";

function ResetPassword() {

  const navigate = useNavigate();

  const [password1, setPassword1] = useState("");
  const [password2, setPassword2] = useState("");

  const handlePassword1 = (e) => {
    setPassword1(e.target.value);
  };

  const handlePassword2 = (e) => {
    setPassword2(e.target.value);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (password1 !== password2) {
      alert("Passwords do not match");
      return;
    }

    try {

      const data = await resetPassword(password1);

      console.log(data);

      setPassword1("");
      setPassword2("");

      alert("Password reset successfully");

      navigate("/login");

    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <main className="resetPage">

      <div className="reset">

        <div className="txt">
          <h2>Reset Password</h2>

          <p>
            Create a new password for your account.
            Make sure it is strong and easy to remember.
          </p>
        </div>

        <form onSubmit={handleResetPassword}>

          <input
            type="password"
            value={password1}
            onChange={handlePassword1}
            placeholder="New Password"
            autoComplete="new-password"
            required
          />

          <input
            type="password"
            value={password2}
            onChange={handlePassword2}
            placeholder="Confirm Password"
            autoComplete="new-password"
            required
          />

          <button
            type="submit"
            className="resetBtn"
          >
            Reset Password
          </button>

        </form>

      </div>

    </main>
  );
}

export default ResetPassword;