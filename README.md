# ELVORA – Personal Portfolio Website

**Creating Digital Experiences That Matter.**

ELVORA is a full-stack personal portfolio website designed to showcase my skills, projects, experience, and achievements through a clean, modern, and responsive interface.

It includes a secure admin panel that allows portfolio content to be managed dynamically without manually editing the website files.

## 🌐 Live Demo

**Website:** https://elvora-3k4a.onrender.com

**GitHub Repository:** https://github.com/akshaya718/ELVORA

## ✨ Features

### Public Portfolio
- Responsive and modern homepage.
- About section.
- Skills showcase.
- Projects portfolio.
- Individual project details.
- Experience and journey section.
- Certificates showcase.
- Contact form.
- Interactive navigation and animations.

### Admin Panel
- Secure admin authentication.
- Admin dashboard.
- Manage projects (Create, Read, Update, Delete).
- Manage skills.
- Manage certificates.
- View and manage contact messages.
- Visitor analytics dashboard.

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- PostgreSQL
- Neon PostgreSQL

### Security
- Express Sessions
- bcrypt
- Helmet
- Express Rate Limit

### Tools & Deployment
- Git
- GitHub
- VS Code
- Render

## 📂 Project Structure

```text
ELVORA/
│
├── public/
│   ├── admin/
│   ├── css/
│   ├── js/
│   ├── images/
│   └── HTML pages
│
├── config/
│   └── session.js
│
├── controllers/
│   ├── authController.js
│   ├── projectController.js
│   ├── skillController.js
│   ├── certificateController.js
│   ├── contactController.js
│   └── analyticsController.js
│
├── database/
│   ├── db.js
│   └── schema.sql
│
├── middleware/
│
├── routes/
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/akshaya718/ELVORA.git
```

### 2. Navigate to the project folder

```bash
cd ELVORA
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

Add the following variables:

```env
PORT=3000
NODE_ENV=development
DATABASE_URL=your_neon_database_url
SESSION_SECRET=your_secure_session_secret
```

Replace the placeholder values with your own credentials.

**Important:** Never upload your `.env` file or database credentials to GitHub.

### 5. Start the application

```bash
npm run start
```

Open your browser:

```text
http://localhost:3000
```

## ☁️ Deployment

ELVORA is deployed using:

- **Frontend and Backend Hosting:** Render
- **Database Hosting:** Neon PostgreSQL
- **Source Code Management:** GitHub

## 🔐 Security

- Password hashing using bcrypt.
- Session-based admin authentication.
- Protected admin pages.
- HTTP security headers using Helmet.
- API rate limiting.
- Environment variables for sensitive configuration.

## 🎯 Project Objective

The main objective of ELVORA is to build a professional online presence while demonstrating practical full-stack web development skills, database integration, authentication, CRUD operations, and deployment.

## 👩‍💻 Developer

**Akshaya S**

GitHub: https://github.com/akshaya718

---

⭐ If you find this project interesting, consider giving the repository a star!

**ELVORA – Creating Digital Experiences That Matter.**