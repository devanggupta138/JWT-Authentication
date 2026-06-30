import './Login.css'
import { Link } from "react-router-dom";
import { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("")
  const [password, setPassword] = useState("")

  async function loginAPI(identifier,password){
    const res = await fetch("http://localhost:5000/auth/login",{
      method : "POST",
      headers :{
        "Content-Type": "application/json"
      },
      body:JSON.stringify({
        identifier : identifier,
        password : password, 
      })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    return data;
    
  }

  const handleIdentifier = (e)=>{
    let text = e.target.value;
    setIdentifier(text);
  }
  
  const handlePassword = (e)=>{
    let pass = e.target.value;
    setPassword(pass);
  }

  const handleLogin = async (e) => {
    e.preventDefault();

    const data = await loginAPI(identifier, password);

    if (!data) return;

    localStorage.setItem("token", data.token);

    setIdentifier("");
    setPassword("");

    navigate("/dashboard");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
        navigate("/dashboard");
    }
  }, [navigate]);

  return (
    <main className="logInPage">
      <div className="logIn">

        <div className="txt">
          <h2>Welcome Back</h2>
          <p>Login to your account</p>
        </div>

        <form onSubmit={(e)=>{
          handleLogin(e)
        }}>
          <input
            id="username"
            name="username"
            type="text"
            value={identifier}
            onChange={(e)=>{
              handleIdentifier(e)
            }}
            placeholder="Username or email "
            required
          />

          <input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(e)=>{
              handlePassword(e)
            }}
            placeholder="Password"
            required
          />

          <button type="submit" className="logInBtn">
            Log In
          </button>
        </form>

        <div className="extra">
          <a href="#">Forgot Password?</a>

          <p>
            Don't have an account?{" "}
            <Link className="signupLink" to="/signup">
              Sign Up
            </Link>
          </p>
        </div>

      </div>
    </main>
  );
}

export default Login;