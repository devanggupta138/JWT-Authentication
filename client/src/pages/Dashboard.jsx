import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";
import Navbar from '../components/Navbar/Navbar.jsx'
import "./Dashboard.css";

function Dashboard() {

    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = async () => {

        try {

            await logout();

            navigate("/login");

        } catch (error) {

            console.log(error);

        }

    };

    return (
        <>
        <Navbar/>

        <div className="dashboardPage">

            <div className="dashboard">

                <div className="dashboardHeader">

                    <h1>👋 Welcome Back</h1>

                    <p>JWT Authentication Dashboard</p>

                </div>

                <div className="statsGrid">

                    <div className="statCard">
                        <span>Username</span>
                        <h3>{user.username}</h3>
                    </div>

                    <div className="statCard">
                        <span>Email</span>
                        <h3>{user.email}</h3>
                    </div>

                </div>

                <button
                    className="logoutBtn"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </div>
        </>

    );

}

export default Dashboard;