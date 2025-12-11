# 🔗 URL Shortener App | Node.js + Express + MongoDB + JWT Auth

A secure and efficient **URL Shortener** web application built using **Express.js**, **MongoDB Atlas**, and **EJS**.  
Users can **sign up, log in, shorten URLs**, and **track analytics** (click count + timestamp).  
Includes **JWT-based authentication**, **role-based access (ADMIN/NORMAL)**, and a clean EJS frontend for managing shortened links.

---

## 🚀 Quick Overview

> 🔧 **Clone & Learn** real-world backend development using Express.js, JWT, and MongoDB.

```bash
git clone https://github.com/<your-username>/URL_Shortner.git
cd URL_Shortner
npm install
npm start




🧩 Features

✅ Authentication & Authorization

Secure login/signup using JWT

Role-based access control (ADMIN / NORMAL)

Cookie-based session handling

✅ URL Management

Create short URLs using nanoid

Redirect to the original URL

Track total visits + timestamps

✅ Frontend

Clean and simple EJS views (home, login, signup)

✅ Database

Fully connected to MongoDB Atlas using Mongoose


⚙️ Tech Stack
Layer	Technology
Backend	Node.js + Express
Database	MongoDB Atlas
ORM	Mongoose
Authentication	JWT (jsonwebtoken)
ID Generator	nanoid
Environment Management	dotenv
Cookie Handling	cookie-parser
Template Engine	EJS
Dev Tool	nodemon



🧠 What I Learned

While building this project, I learned how to:

Structure scalable Express.js applications

Implement JWT authentication and cookie-based sessions

Use middleware for authorization and access control

Perform CRUD operations with Mongoose

Connect securely to MongoDB Atlas

Use EJS for server-side rendering

Handle user redirection and analytics tracking



🛠️ Installation & Setup

1️⃣ Clone the Repository

git clone https://github.com/<your-username>/URL_Shortner.git
cd URL_Shortner


2️⃣ Install Dependencies

npm install


3️⃣ Create a .env File

MONGO_URI=your_mongodb_atlas_connection_string
PORT=8000


4️⃣ Start the Server

npm start


5️⃣ Visit the App

http://localhost:8000




📁 Folder Structure
URL_Shortner/
│
├── index.js                # Main server file
├── connect.js              # MongoDB Atlas connection
│
├── model/
│   ├── user.js             # User schema
│   └── url.js              # URL schema
│
├── routes/
│   ├── staticRoute.js      # Renders home/login/signup
│   ├── user.js             # User signup & login logic
│   └── url.js              # URL creation & analytics
│
├── middleware/
│   └── auth.js             # JWT authentication & authorization middleware
│
├── service/
│   └── auth.js             # setUser() and getUser() helpers
│
├── views/
│   ├── home.ejs
│   ├── login.ejs
│   ├── signup.ejs
│   └── style.css
│
└── package.json




🔒 Roles & Access
Role	Permissions
NORMAL	Create and manage own URLs
ADMIN	View all users’ URLs



🧠 Clone & Learn

This project is perfect for learning:

Authentication systems using JWT

Secure cookie-based sessions

Modular Express routing

Database relationships with MongoDB & Mongoose

Middleware and clean code architecture

💡 Build this project to strengthen your Node.js + Express + MongoDB skills with real-world logic and structure.






#Feel free to use, modify, and learn from it.