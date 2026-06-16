# Task Management Application

A full-stack task management system built using modern web technologies.

---

## 🚀 Tech Stack

### Frontend
- Next.js
- React
- Axios
- CSS / Tailwind

### Backend
- Node.js
- Express.js
- Prisma ORM
- JWT Authentication

### Database
- PostgreSQL (Neon DB)

---

## 📌 Features

- User Signup & Login (JWT Authentication)
- Create, Update, Delete Tasks
- Task Filtering (Search, Status, Pagination)
- Secure REST APIs with JWT Middleware
- User-specific task management
- Responsive UI

---

## 🌐 Live Links

Frontend:
https://task-management-app-rho-neon.vercel.app

Backend:
https://task-management-api-u67p.onrender.com

---

## ⚙️ Environment Variables

### Backend (.env)


DATABASE_URL=your_database_url_here
JWT_SECRET=your_secret_key
PORT=5000


---

### Frontend (.env.local)


NEXT_PUBLIC_API_URL=https://task-management-api-u67p.onrender.com


---

### Example File (.env.example)


DATABASE_URL=your_database_url_here
JWT_SECRET=your_secret_key
PORT=5000
NEXT_PUBLIC_API_URL=your_frontend_api_url


---

## 🛠️ Setup Instructions

### Backend
```bash id="backend_setup"
npm install
npx prisma generate
npx prisma db push
node server.js
Frontend
npm install
npm run dev
📦 API Endpoints
Auth
POST /api/auth/signup
POST /api/auth/login
Tasks
GET /api/tasks
POST /api/tasks
PATCH /api/tasks/:id
DELETE /api/tasks/:id
🧪 Notes
JWT authentication used
Each user sees only their own tasks
Backend deployed on Render
Frontend deployed on Vercel
Database hosted on Neon PostgreSQL
👨‍💻 Author

Lakshmi Kumari Katteboina
Full Stack Developer