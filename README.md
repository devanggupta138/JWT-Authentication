# 🔐 Authentication using MERN Stack

A full-stack authentication system built using the MERN stack. This project implements secure user authentication using JSON Web Tokens (JWT), password hashing with bcrypt, protected routes, and React frontend integration.

---

## 🚀 Features

### Authentication
- User Signup
- User Login
- Password Hashing using bcrypt
- JWT Token Generation
- JWT Verification
- Protected Profile API
- Logout Functionality

### Security
- Password stored in hashed format
- JWT Authentication
- Protected Backend Routes
- Invalid/Expired Token Handling
- Redirect unauthorized users to Login
- Redirect authenticated users to Dashboard

### Frontend
- React Forms
- Controlled Inputs
- Dashboard
- Loading State
- Route Protection
- Local Storage Authentication

---

## 🛠 Tech Stack

### Frontend
- React
- React Router DOM
- Fetch API
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcrypt
- JSON Web Token (JWT)
- dotenv
- CORS

---

## 📂 Folder Structure

```
project
│
├── client
│   ├── components
│   ├── pages
│   ├── App.jsx
│   └── main.jsx
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── .env
│   └── server.js
│
└── README.md
```

---

## 🔄 Authentication Flow

```
User Login
      │
      ▼
POST /auth/login
      │
      ▼
Find User
      │
      ▼
bcrypt.compare()
      │
      ▼
JWT Token Generated
      │
      ▼
React Receives Token
      │
      ▼
Store Token in localStorage
      │
      ▼
Dashboard
      │
      ▼
GET /auth/profile
      │
      ▼
JWT Middleware
      │
      ▼
jwt.verify()
      │
      ▼
Profile Controller
      │
      ▼
MongoDB
      │
      ▼
User Data
```

---

## 📌 API Endpoints

### Signup

```
POST /auth/signup
```

Creates a new user account.

---

### Login

```
POST /auth/login
```

Authenticates the user and returns a JWT token.

---

### Profile

```
GET /auth/profile
```

Protected route that returns authenticated user details.

---

## ⚙️ Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Install Dependencies

Client

```bash
cd client
npm install
```

Server

```bash
cd server
npm install
```

---

### Environment Variables

Create a `.env` file inside the server folder.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

### Start Backend

```bash
npm run dev
```

---

### Start Frontend

```bash
npm run dev
```

---

## 📚 Concepts Learned

- MERN Full Stack Integration
- MVC Architecture
- REST APIs
- MongoDB Atlas
- Mongoose Models
- Express Routing
- Controllers
- Middleware
- Password Hashing
- JWT Authentication
- Protected Routes
- Authentication Flow
- Local Storage
- React Hooks
- Fetch API
- Async/Await

---

## 🎯 Future Improvements

- Refresh Token Authentication
- HTTP Only Cookies
- Forgot Password
- OTP Verification
- Email Verification
- Google OAuth
- Role Based Authentication

---

## 👨‍💻 Author

**Devang Gupta**

Built as a learning project to understand full-stack authentication using the MERN stack.