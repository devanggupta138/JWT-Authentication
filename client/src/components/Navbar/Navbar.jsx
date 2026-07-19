import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import "./Navbar.css";

function Navbar() {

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

        <nav className="navbar">

            <NavLink to="/" className="logo">
                🔐 JWT Auth
            </NavLink>

            <div className="navLinks">

                <NavLink to="/">Home</NavLink>

                {user ? (
                    <>
                        <NavLink to="/dashboard">
                            Dashboard
                        </NavLink>

                        <span className="username">
                            {user.username}
                        </span>

                        <button
                            className="navLogoutBtn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <NavLink to="/login">
                            Login
                        </NavLink>

                        <NavLink to="/signup">
                            Signup
                        </NavLink>
                    </>
                )}

            </div>

        </nav>

    );

}

export default Navbar;