import { Link } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import "./Home.css";

function Home() {
  return (
    <>
      <Navbar/>
      <main className="homePage">
        <div className="home">

          <h1>JWT Authentication</h1>
          <p>Simple Authentication System using MERN Stack</p>

          <div className="buttons">
            <Link to="/login">
              <button className="loginBtn">
                Log In
              </button>
            </Link>

            <Link to="/signup">
              <button className="signupBtn">
                Sign Up
              </button>
            </Link>
          </div>

        </div>
      </main>
    </>
  );
}

export default Home;