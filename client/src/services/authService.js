import api from "./api";

// Signup
export const signup = async (userData) => {
  const response = await api.post("/auth/signup", userData);
  return response.data;
};

// Login
export const login = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};

// Send Verification OTP
export const sendVerificationOTP = async (email) => {
  const response = await api.post("/auth/resend-verification-otp", { email });
  return response.data;
};

// Verify Email
export const verifyEmail = async (email, otp) => {
  const response = await api.post("/auth/verify-email", { email, otp });
  return response.data;
};

// Forgot Password
export const forgotPassword = async (email) => {
  const response = await api.post("/auth/forgot-password", { email });
  return response.data;
};

// Verify Reset OTP
export const verifyResetOTP = async (email, otp) => {
  const response = await api.post("/auth/verify-reset-otp", { email, otp });
  return response.data;
};

// Reset Password
export const resetPassword = async (newPassword) => {
  const response = await api.post("/auth/reset-password", { newPassword });
  return response.data;
};

// Logout
export const logout = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};

// Get Current User
export const getCurrentUser = async () => {
  const response = await api.get("/auth/profile");
  return response.data;
};