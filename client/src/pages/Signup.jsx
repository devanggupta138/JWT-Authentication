import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { signup } from "../services/authService";
import "./Signup.css";

function Signup() {

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password1, setPassword1] = useState("");
  const [password2, setPassword2] = useState("");

  const navigate = useNavigate();

  const handleUsername = (e) => {
    setUsername(e.target.value);
  };

  const handleEmail = (e) => {
    setEmail(e.target.value);
  };

  const handlePassword1 = (e) => {
    setPassword1(e.target.value);
  };

  const handlePassword2 = (e) => {
    setPassword2(e.target.value);
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password1 !== password2) {
      alert("Passwords do not match");
      return;
    }

    try {

      const data = await signup({
        username,
        email,
        password: password1,
      });

      console.log(data);

      setUsername("");
      setEmail("");
      setPassword1("");
      setPassword2("");

      navigate("/verify-email", {
        state: { email },
      });

    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <main className="signUpPage">
      <div className="signUp">

        <div className="txt">
          <h2>Create Account</h2>
          <p>Sign up to get started</p>
        </div>

        <form onSubmit={handleSignup}>

          <input
            type="text"
            value={username}
            onChange={handleUsername}
            placeholder="Username"
            autoComplete="username"
            required
          />

          <input
            type="email"
            value={email}
            onChange={handleEmail}
            placeholder="Email"
            autoComplete="email"
            required
          />

          <input
            type="password"
            value={password1}
            onChange={handlePassword1}
            placeholder="Password"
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
            className="signUpBtn"
          >
            Create Account
          </button>

        </form>

        <div className="extra">
          <p>
            Already have an account?{" "}
            <Link className="loginLink" to="/login">
              Log In
            </Link>
          </p>
        </div>

      </div>
    </main>
  );
}

export default Signup;