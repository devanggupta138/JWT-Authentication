import { Link } from "react-router-dom";
import "./Signup.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password1, setPassword1] = useState("")
    const [password2, setPassword2] = useState("")
    const navigate = useNavigate()
  
    async function signUpAPI(username,email,password){
      const res = await fetch("http://localhost:5000/auth/signup",{
        method : "POST",
        headers :{
          "Content-Type": "application/json"
        },
        body:JSON.stringify({
          username : username,
          email : email,
          password : password, 
        })
      });
  
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }
      
      return data;
      
    }
  
    const handleUsername = (e)=>{
      setUsername(e.target.value);
    }
    
    const handleEmail = (e)=>{
      setEmail(e.target.value);
    }
    
    const handlePassword1 = (e)=>{
      setPassword1(e.target.value);
    }
    const handlePassword2 = (e)=>{
      setPassword2(e.target.value);
    }

    const handleSignup = async (e) => {
      e.preventDefault()
      if(password1 === password2){
        try {
          const data = await signUpAPI(username, email, password1);

          console.log(data);

          setUsername("");
          setEmail("");
          setPassword1("");
          setPassword2("");

        } catch (error) {
            alert(error.message);
        }
      }else{
        console.log("Password mismatch");
      }
    }

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            navigate("/dashboard");
        }
      }, [navigate]);

  return (
    <main className="signUpPage">
      <div className="signUp">

        <div className="txt">
          <h2>Create Account</h2>
          <p>Sign up to get started</p>
        </div>

        <form onSubmit={(e)=>{
              handleSignup(e)
            }}>

          <input
            type="text"
            name="username"
            value={username}
            onChange={(e)=>{
              handleUsername(e)
            }}
            placeholder="Username"
            required
          />

          <input
            type="text"
            name="email"
            value={email}
            onChange={(e)=>{
              handleEmail(e)
            }}
            placeholder="Email"
            required
          />

          <input
            type="password"
            name="password"
            value={password1}
            onChange={(e)=>{
              handlePassword1(e)
            }}
            placeholder="Password"
            required
          />

          <input
            type="password"
            name="confirmPassword"
            value={password2}
            onChange={(e)=>{
              handlePassword2(e)
            }}
            placeholder="Re-enter Password"
            required
          />

          <button type="submit" className="signUpBtn">
            Create Account
          </button>

        </form>

        <div className="extra">
          <p>
            Already have an account? {" "}
            <Link className="loginLink" to="/login">
              Log in
            </Link>
          </p>
        </div>

      </div>
    </main>
  );
}

export default Signup;