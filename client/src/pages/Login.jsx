import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { login } from "../services/authService";
import { useAuth } from "../context/useAuth";

function Login() {

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const handleIdentifier = (e) => {
    setIdentifier(e.target.value);
  };

  const handlePassword = (e) => {
    setPassword(e.target.value);
  };

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

        const data = await login({
            identifier,
            password,
        });

        console.log(data);

        await refreshUser();

        setIdentifier("");
        setPassword("");

        navigate("/dashboard");

    } catch (error) {
        alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <main className="logInPage">
      <div className="logIn">

        <div className="txt">
          <h2>Welcome Back</h2>
          <p>Login to your account</p>
        </div>

        <form onSubmit={handleLogin}>

          <input
            type="text"
            value={identifier}
            onChange={handleIdentifier}
            placeholder="Username or Email"
            autoComplete="username"
            required
          />

          <input
            type="password"
            value={password}
            onChange={handlePassword}
            placeholder="Password"
            autoComplete="current-password"
            required
          />

          <button
            type="submit"
            className="logInBtn"
          >
            Log In
          </button>

        </form>

        <div className="extra">

          <Link
            className="forgotLink"
            to="/forgot-password"
          >
            Forgot Password?
          </Link>

          <p>
            Don't have an account?{" "}
            <Link
              className="signupLink"
              to="/signup"
            >
              Sign Up
            </Link>
          </p>

        </div>

      </div>
    </main>
  );
}

export default Login;