# 🚀 Task Management App (Full Stack)

A full-stack task management application built using modern web technologies.

---

## 🧠 Tech Stack

### Frontend
- Next.js
- Axios
- CSS (Inline Styling)

### Backend
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- JWT Authentication

---

## ✨ Features

### 👤 Authentication
- User Signup / Login
- JWT-based authentication
- Protected routes

### 📋 Task Management
- Create tasks
- Edit tasks
- Delete tasks
- Mark tasks as complete / pending

### 🔍 Advanced Features
- Search tasks by title
- Filter by status (Pending / Completed)
- Server-side pagination
- Dark mode UI

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/TaskManagementApp.git
cd TaskManagementApp

2️⃣ Backend Setup
cd backend
npm install

Create .env file:

DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secret_key
PORT=5000

Run backend:

npm run dev

Backend runs at:

http://localhost:5000
3️⃣ Frontend Setup
cd frontend
npm install
npm run dev

Frontend runs at:

http://localhost:3000
📁 Project Structure
TaskManagementApp/
│
├── backend/
│   ├── prisma/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── .env.example
│
├── frontend/
│   ├── app/
│
├── README.md
🔐 Environment Security

.env file is NOT pushed to GitHub
Only .env.example is included
Real credentials must be added locally

👨‍💻 Author
Lakshmi Katteboina
