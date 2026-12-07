# Interview Prep Platform

A full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** web application designed to help students and developers prepare for technical interviews through organized interview questions, practice, and progress tracking.

## 🚀 Features

* 🔐 User Registration & Login
* 🔑 JWT-based Authentication
* 👤 User Profile Management
* 📚 Interview Questions & Answers
* 💻 Technical Interview Preparation
* 🔎 Search and Filter Questions
* 📊 Track Interview Preparation Progress
* 🎯 Practice Questions by Category
* 📱 Responsive User Interface
* 🔒 Protected Routes and APIs

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript (ES6+)
* HTML5
* CSS3
* Axios
* React Router

### Backend

* Node.js
* Express.js
* RESTful APIs
* JWT Authentication
* bcrypt

### Database

* MongoDB
* Mongoose

### Tools

* Git
* GitHub
* Postman
* VS Code

## 📂 Project Structure

```text
interview-prep-platform/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/interview-prep-platform.git
```

```bash
cd interview-prep-platform
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

> Never upload your `.env` file or expose database credentials, JWT secrets, API keys, or passwords on GitHub.

### 4. Start the Backend

```bash
npm run dev
```

Or:

```bash
npm start
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

The application will then be available at the local development URL shown by Vite.

## 🔑 Authentication

The application uses **JWT (JSON Web Token)** authentication for securing user accounts and protected API routes.

The general authentication flow is:

```text
User Login
    ↓
Credentials Verification
    ↓
JWT Token Generated
    ↓
Token Sent to Client
    ↓
Protected API Request
    ↓
Token Verification
    ↓
Authorized Response
```

Passwords are securely hashed using **bcrypt** before being stored in the database.

## 🔌 API

The backend provides RESTful API endpoints for handling authentication, users, interview questions, and other application functionality.

Example structure:

```text
/api/auth
/api/users
/api/questions
```

Use **Postman** to test and verify API endpoints during development.

## 🎯 Project Goals

The main goals of this project are to:

* Provide an organized platform for technical interview preparation.
* Help users practice interview questions.
* Demonstrate full-stack MERN development skills.
* Implement authentication and protected APIs.
* Work with MongoDB and REST APIs.
* Build a practical real-world web application.

## 📈 Future Improvements

Planned improvements include:

* AI-powered interview practice
* Mock interview sessions
* Automated answer evaluation
* Interview performance analytics
* More question categories
* Difficulty-based question filtering
* Bookmarking questions
* Timed interview practice
* Personalized preparation recommendations

## 👨‍💻 Author

**Zuhair Hussain**

Software Engineering Graduate | MERN Stack Developer

* GitHub: https://github.com/zuhair-swe
* LinkedIn: https://linkedin.com/in/zuhair-swe/

## 📄 License

This project is developed for learning, portfolio, and educational purposes.
