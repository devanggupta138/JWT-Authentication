# 🔐 JWT Authentication System

A production-style Full Stack Authentication System built using the **MERN Stack**. This project implements secure user authentication with **JWT**, **HTTP-only Cookies**, **Email Verification**, **Password Reset**, and **Protected Routes** using **React Context API**.

---

# 🚀 Features

### Authentication

* User Signup
* User Login
* Secure Logout
* JWT Authentication
* HTTP-only Cookie Authentication

### Email Verification

* OTP Verification
* Resend OTP
* Email Confirmation

### Password Management

* Forgot Password
* Reset Password using OTP
* Password Reset Success Email

### Frontend

* React + Vite
* React Router DOM
* AuthContext
* Custom useAuth Hook
* Protected Routes
* Public Routes
* Dynamic Navbar
* Responsive Dashboard
* Global Authentication State

### Backend

* Express.js
* MongoDB + Mongoose
* JWT
* bcrypt Password Hashing
* Nodemailer
* Cookie Parser
* CORS Configuration

---

# 🛠 Tech Stack

### Frontend

* React
* Vite
* React Router DOM
* Axios
* CSS

### Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT
* bcrypt
* Nodemailer
* Cookie Parser

---

# 📂 Project Structure

```text
Authentication/

├── client/
│
│   ├── src/
│   │
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Spinner/
│   │   ├── ProtectedRoute/
│   │   └── PublicRoute/
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── useAuth.js
│   │
│   ├── pages/
│   │
│   ├── services/
│   │
│   └── App.jsx
│
└── server/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── utils/
    └── server.js
```

---

# 🔄 Authentication Flow

```text
Signup
   │
   ▼
Email Verification
   │
   ▼
Login
   │
   ▼
JWT Generated
   │
   ▼
HTTP-only Cookie
   │
   ▼
AuthContext
   │
   ▼
Protected Routes
```

---

# 🔒 Security Features

* JWT Authentication
* HTTP-only Cookies
* Password Hashing using bcrypt
* Email Verification
* OTP Expiration
* Password Reset OTP
* Protected API Routes
* Authentication Middleware
* Secure Logout

---

# 📸 Pages

* Home
* Signup
* Login
* Verify Email
* Forgot Password
* Reset Password
* Dashboard

---

# ⚙️ Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Install Client

```bash
cd client
npm install
```

### Install Server

```bash
cd ../server
npm install
```

---

# 🔑 Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

CLIENT_URL=http://localhost:5173

EMAIL_USER=your_email@gmail.com

EMAIL_PASS=your_app_password
```

---

# ▶️ Run Project

### Backend

```bash
cd server
npm run dev
```

### Frontend

```bash
cd client
npm run dev
```

---

# 📚 What I Learned

* React Context API
* Custom Hooks
* JWT Authentication
* HTTP-only Cookies
* React Protected Routes
* Public Routes
* Authentication Architecture
* MongoDB Authentication Flow
* Email Verification
* Password Reset Workflow
* Express Middleware
* REST API Design
* State Management

---

# 🚀 Future Improvements

* Toast Notifications
* Form Validation
* User Profile Page
* Change Password
* Remember Me
* Refresh Token Authentication
* Deployment (Vercel + Render)

---

# 👨‍💻 Author

**Devang Gupta**

Built using the MERN Stack.
