import { Link } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import "./Dashboard.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true);
  
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  
  useEffect(()=>{
    async function getProfile(){
      const token = localStorage.getItem("token");

      if (!token) {
          navigate("/login");
          return;
      }
      let res = await fetch("http://localhost:5000/auth/profile", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      if(!res.ok){
        localStorage.removeItem("token");
        navigate("/login");
        return;
      }
      const data = await res.json();
      setUser(data);
      setLoading(false)
    }
    getProfile();
  },[navigate])

  if(loading){
    return <h2>Loading...</h2>;
  }
  

  return (
    <>
      <Navbar/>
      <main className="dashboardPage">
        <div className="dashboard">

          <h1>Welcome {user?.username} 👋</h1>
          <p>You have successfully logged in.</p>

          <div className="dashboardBtns">
            {/* <button className="profileBtn">
              My Profile
            </button> */}

            <button className="logoutBtn"
              onClick={handleLogout}>
              Logout
            </button>
          </div>

          <Link className="homeLink" to="/">
            Back to Home
          </Link>

        </div>
      </main>
    </>
  );
}

export default Dashboard;