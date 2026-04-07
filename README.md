# 📝 User & Todo Management Web App

A full-stack web application for managing users and their tasks (todos) with secure authentication and role-based access control.

---

## 🚀 Features

### 👤 Authentication
- User Registration & Login
- JWT-based Authentication
- Secure Logout using Redis (Token Blacklisting)

### 🧑‍💻 User Roles
- **User**
  - Can manage their own todos
- **Admin**
  - Can view all users
  - Can view any user's todos
  - Can delete users and their todos

### 📋 Todo Management
- Create Todo
- Read Todos
- Update Todo
- Delete Todo
- User-specific todos

### 🔐 Security
- Protected Routes (Frontend + Backend)
- Role-based Authorization (Admin/User)
- Token Blacklisting using Redis
- Prevent unauthorized access

---

## 🛠️ Tech Stack

### Frontend
- React
- React Router
- Tailwind CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB (Mongoose)

### Authentication & Security
- JSON Web Token (JWT)
- Redis (for logout token blacklist)

---

## 📂 Project Structure

project-root/
│
├── backend/
│ ├── controller/
│ ├── middleware/
│ ├── model/
│ ├── routes/
│ ├── config/
│ └── server.js
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ ├── components/
│ │ ├── App.jsx
│ │ └── main.jsx
│ └── index.html
│
└── README.md


---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository
```bash
git clone <your-repo-link>
cd project-folder
2️⃣ Backend Setup
cd backend
npm install
Create .env file:

PORT=5000
MONGO_URI=your_mongodb_uri
SECRET=your_jwt_secret
Run backend:

npm run dev
3️⃣ Redis Setup (Important)
Make sure Redis is running:

redis-server
4️⃣ Frontend Setup
cd frontend
npm install
npm run dev
🔗 API Endpoints
🔐 Auth
POST /api/auth/register

POST /api/auth/login

POST /api/auth/logout

👤 Users (Admin)
GET /api/users

DELETE /api/users/delete/:id

📋 Todos
GET /api/todo → Current user todos

GET /api/todo/user/:userId → Admin only

POST /api/todo

PATCH /api/todo/:id

DELETE /api/todo/:id

🔄 How It Works
User registers & logs in → gets JWT token

Token stored in frontend (localStorage)

Every request sends token in headers

Backend verifies token using middleware

Role-based logic decides access:

User → own data only

Admin → all data access

🧠 Key Concepts Implemented
JWT Authentication

Role-Based Access Control (RBAC)

Middleware Security

RESTful APIs

CRUD Operations

Protected Routes (Frontend + Backend)

Token Blacklisting with Redis

📸 Screens
Login Page

Dashboard (Users List)

Todo Page (CRUD Operations)

📌 Future Improvements
Add pagination for users & todos

Add search & filters

Add notifications (toast messages)

Deploy on cloud (Vercel + Render)

👨‍💻 Author
Abdul Wahab
Frontend & Backend Developer