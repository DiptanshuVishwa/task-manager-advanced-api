# 🚀 Task Manager API (Advanced Backend Assignment)

A scalable **Task Management System** built with a focus on **backend architecture, security, and API design**.  
This project demonstrates authentication, role-based access control, API versioning, validation, and documentation.

---

## 🌐 Live Links

🔗 **Frontend (Vercel)**  
https://task-manager-app-one-snowy.vercel.app  

🔗 **Backend API (Render)**  
https://task-manager-advanced-backend.onrender.com 

🔗 **GitHub Repository**  
https://github.com/DiptanshuVishwa/task-manager-advanced-api  

---

## 📌 API Documentation

👉 Swagger UI (Local)  
http://localhost:5000/api-docs  

---

## 🧰 Tech Stack

### Backend (Primary Focus)
- Node.js  
- Express.js  
- MongoDB Atlas  
- JWT Authentication  
- bcrypt (password hashing)  
- express-validator (input validation)  
- Swagger (API documentation)  

### Frontend (Supportive UI)
- React (Vite)  
- Axios  
- Tailwind CSS  

---

## ✨ Core Features

### 🔐 Authentication & Authorization
- User Registration & Login  
- JWT-based authentication (HTTP-only cookies)  
- Role-based access control (User / Admin)  

---

### 📦 Task Management (CRUD)
- Create tasks  
- View tasks (with pagination)  
- Update tasks  
- Delete tasks (**Admin-only**)  
- Search tasks  
- Filter by status  

---

### 🛡 Security Practices
- Password hashing using bcrypt  
- Secure JWT handling via cookies  
- Input validation using express-validator  
- AES encryption for sensitive task data  
- Protected routes (user-specific access)  

---

### ⚙️ API Design
- RESTful API structure  
- Proper HTTP status codes  
- Modular architecture (controllers, routes, middleware)  
- API versioning implemented:

```
/api/v1/auth
/api/v1/tasks
```

---

### 📄 API Documentation
- Swagger UI integration  
- Interactive API testing  
- Clear request/response structure  

---

## 📁 Project Structure

```
task-manager-advanced-api
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   └── server.js
│
├── frontend
│   ├── components
│   ├── pages
│   ├── services
│   └── App.jsx
│
└── README.md
```

---

## ⚙️ Local Setup

### 1️⃣ Clone Repository

```
git clone https://github.com/DiptanshuVishwa/task-manager-advanced-api.git
cd task-manager-advanced-api
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
```

Create `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_jwt_secret
AES_SECRET=your_encryption_key
```

Run backend:

```
npm run dev
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 📡 API Endpoints

### 🔐 Authentication

```
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/logout
```

---

### 📦 Tasks

```
GET    /api/v1/tasks
POST   /api/v1/tasks
PUT    /api/v1/tasks/:id
DELETE /api/v1/tasks/:id   (Admin only)
```

---

## 👥 Roles

- **User** → Can create, view, update their own tasks  
- **Admin** → Can delete any task  

---

## 📈 Scalability Notes

- Can be extended into microservices architecture  
- Redis can be added for caching  
- Load balancing can be used for high traffic  
- Logging (Winston/Morgan) can be integrated  
- Docker can be used for containerized deployment  

---

## 🚀 Future Improvements

- Refresh token implementation  
- Rate limiting (API security)  
- Task priority & deadlines  
- File uploads (attachments)  
- Real-time updates (WebSockets)  

---

## 👨‍💻 Author

**Diptanshu Vishwa**  
Full-Stack Developer | MERN Stack  

🔗 GitHub  
https://github.com/DiptanshuVishwa  