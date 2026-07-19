import { Link } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import "./Home.css";

function Home() {
  return (
    <>
      <Navbar />

      <main className="homePage">
        <section className="hero">

          <span className="badge">MERN Authentication</span>

          <h1>
            Secure JWT
            <br />
            Authentication System
          </h1>

          <p>
            A complete authentication system built with
            MongoDB, Express.js, React and Node.js featuring
            Email Verification, Password Reset and HTTP-Only Cookies.
          </p>

          <div className="features">
            <span>✓ JWT Authentication</span>
            <span>✓ Email Verification</span>
            <span>✓ Password Reset</span>
            <span>✓ HTTP-Only Cookies</span>
          </div>

          <div className="buttons">
            <Link to="/login" className="btn loginBtn">
              Log In
            </Link>

            <Link to="/signup" className="btn signupBtn">
              Create Account
            </Link>
          </div>

        </section>
      </main>
    </>
  );
}

export default Home;