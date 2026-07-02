<div align="center">

# 🎓 Agentic Chatbot for EduReach College Platform

### 🤖 AI-Powered College Admission & Counseling Platform

An intelligent college counseling platform that helps prospective students explore courses, placements, admissions, campus facilities, and more through an AI-powered chatbot and secure authentication system.

---

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-24-green?logo=node.js)
![Express](https://img.shields.io/badge/Express.js-5-black?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?logo=mongodb)
![LangChain](https://img.shields.io/badge/LangChain-AI-yellow)
![Google Gemini](https://img.shields.io/badge/Google-Gemini-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38B2AC?logo=tailwind-css)
![Vercel](https://img.shields.io/badge/Frontend-Vercel-black?logo=vercel)
![Render](https://img.shields.io/badge/Backend-Render-46E3B7?logo=render)

</div>

---

# 🌐 Live Demo

### 🚀 Frontend

> agentic-chatbot-for-edureach-platform-9sea-gtxsjk7ie.vercel.app

### ⚙ Backend API

> https://agentic-chatbot-for-edureach-platform-3.onrender.com

---

# 📸 Screenshots

## 🏠 Home Page

<img src="./screenshots/homepage.png" width="100%" />

---

## 🤖 AI Counselor

<img src="./screenshots/chatbot.png" width="100%" />

---

## 🔐 Login Page

<img src="./screenshots/login.png" width="100%" />

---

# 📖 About The Project

Choosing the right college is often confusing for students because information is scattered across multiple webpages.

The **Agentic Chatbot for EduReach College Platform** solves this problem by providing a modern AI-powered admission counselor that answers student questions instantly.

Students can learn about:

- 🎓 Courses
- 💰 Fees
- 🏫 Campus
- 📚 Departments
- 👨‍🏫 Faculty
- 🏆 Placements
- 🛏 Hostel
- 📅 Admission Process
- 📞 Contact Details

without navigating dozens of pages.

---

# ✨ Features

## 👨‍🎓 Student Portal

✅ Beautiful Landing Page

✅ Responsive UI

✅ College Overview

✅ Courses Offered

✅ Placement Statistics

✅ Campus Facilities

✅ Faculty Showcase

✅ Events Gallery

✅ AI Counselor

✅ Voice AI Ready

---

## 🔐 Authentication

- JWT Authentication
- User Registration
- User Login
- Password Encryption
- Protected Routes
- MongoDB User Storage

---

## 🤖 AI Features

- Google Gemini AI
- LangChain Integration
- AI College Counselor
- Natural Language Queries
- RAG Ready Architecture
- Voice AI Integration (Vapi)

---

## 💬 Example Questions

Students can ask:

```
What courses do you offer?

Tell me about placements.

What is the fee structure?

Is hostel available?

How do I apply?

Who are the recruiters?

Tell me about scholarships.

What is the highest package?

Can I visit the campus?
```

---

# 🏗 System Architecture

```
                    +----------------------+
                    |     React Client     |
                    +----------+-----------+
                               |
                               |
                               ▼
                    +----------------------+
                    |     Express Server    |
                    +----------+-----------+
                               |
              +----------------+----------------+
              |                                 |
              ▼                                 ▼
      MongoDB Atlas                     Google Gemini
           │                                  │
           │                                  │
           └──────────────┬───────────────────┘
                          │
                          ▼
                   AI Response Returned
                          │
                          ▼
                    React Chat Interface
```

---

# 🛠 Tech Stack

## Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Axios
- React Router
- React Hot Toast
- Lucide React

---

## Backend

- Node.js
- Express.js
- TypeScript
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs

---

## Artificial Intelligence

- Google Gemini
- LangChain
- MongoDB Atlas Vector Search
- Vapi Voice AI

---

## Deployment

| Service | Platform |
|----------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

---

# 📂 Folder Structure

```
Agentic-Chatbot-For-Edureach-Platform
│
├── client
│   │
│   ├── public
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   ├── context
│   │   ├── data
│   │   ├── pages
│   │   ├── services
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   ├── package.json
│   └── vite.config.ts
│
├── server
│   │
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── services
│   │   ├── utils
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   └── package.json
│
└── README.md
```

---

# ⚙ Environment Variables

## Backend (.env)

```env
PORT=5000

MONGODB_URI=YOUR_MONGODB_URI

JWT_SECRET=YOUR_SECRET

JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:5173

GOOGLE_API_KEY=YOUR_GOOGLE_API_KEY
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/Agentic-Chatbot-For-Edureach-Platform.git
```

---

## Backend

```bash
cd server

npm install

npm run dev
```

Runs at

```
http://localhost:5000
```

---

## Frontend

```bash
cd client

npm install

npm run dev
```

Runs at

```
http://localhost:5173
```

---

# 📡 REST API

## Authentication

### Register

```
POST /api/auth/register
```

Request

```json
{
    "name":"Rahul",
    "email":"rahul@test.com",
    "password":"123456",
    "phone":"9876543210"
}
```

---

### Login

```
POST /api/auth/login
```

---

## Chatbot

```
POST /api/chat/message
```

Request

```json
{
    "message":"Tell me about placements"
}
```

Response

```json
{
  "success": true,
  "data": {
    "message":"Our college has excellent placement opportunities..."
  }
}
```

---

# 🔐 Authentication Flow

```
User

↓

Register/Login

↓

JWT Generated

↓

Stored in Browser

↓

Protected Routes

↓

Authenticated User
```

---

# 🤖 AI Flow

```
User

↓

Chat Interface

↓

Express API

↓

LangChain

↓

Google Gemini

↓

Generated Response

↓

Displayed to User
```

---

# 🌟 Future Enhancements

- 📄 PDF Knowledge Base (RAG)
- 🎤 Voice Calling AI Agent
- 📅 Admission Appointment Booking
- 📲 WhatsApp Integration
- 📊 Admin Dashboard
- 📈 Student Analytics
- 🌍 Multi-language Support
- 🧠 Personalized Recommendations
- 📧 Email Automation
- 🎥 Virtual Campus Tour

---

# 📚 Learning Outcomes

This project demonstrates practical implementation of:

- Full Stack Development
- Authentication with JWT
- MongoDB Integration
- REST API Design
- AI Chatbot Development
- LangChain
- Google Gemini API
- Deployment using Render
- Deployment using Vercel
- Modern React Development
- TypeScript
- Tailwind CSS

---

# 👨‍💻 Developer

## Amrutha Jaganathan

🎓 B.Tech Artificial Intelligence

💻 Full Stack Developer

🤖 AI Enthusiast

🎯 UPSC Aspirant

GitHub

https://github.com/Amru569

---

<div align="center">

## ⭐ If you found this project useful,

### Give it a ⭐ on GitHub!

Made with ❤️ using React • Node.js • MongoDB • Gemini AI

</div>
