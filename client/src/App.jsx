import {Home, Login, Signup, VerifyEmail, ForgotPassword, ResetPassword, Dashboard,} from "./pages";
import { Routes, Route } from "react-router-dom";
import { useAuth } from "./context/useAuth";
import Spinner from "./components/Spinner/Spinner";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import PublicRoute from "./components/PublicRoute/PublicRoute";
import './App.css'

function App() {
  const { loading } = useAuth();
  if (loading) {
      return <Spinner />;
  }

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
            path="/login"
            element={
                <PublicRoute>
                    <Login />
                </PublicRoute>
            }
        />
        <Route
            path="/signup"
            element={
                <PublicRoute>
                    <Signup />
                </PublicRoute>
            }
        />
        <Route
            path="/verify-email"
            element={
                <PublicRoute>
                    <VerifyEmail />
                </PublicRoute>
            }
        />
        <Route
            path="/forgot-password"
            element={
                <PublicRoute>
                    <ForgotPassword />
                </PublicRoute>
            }
        />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/dashboard"  element={
                                          <ProtectedRoute>
                                              <Dashboard />
                                          </ProtectedRoute>
                                      }
        />
      </Routes>
    </>
  );
}

export default App;
