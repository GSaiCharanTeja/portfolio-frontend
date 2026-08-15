# 🌐 Personal Portfolio

A modern full-stack personal portfolio website built to showcase my skills, projects, experience, achievements, and activities.

The portfolio includes a contact system where visitors can send messages, and an admin dashboard where I can securely log in and manage received messages.

## 🚀 Live Demo

🌐 Portfolio:
https://portfolio-frontend-4hkb.onrender.com

## ✨ Features

- 🏠 Modern responsive portfolio website
- 👨‍💻 Personal introduction and profile
- 🛠️ Skills and technologies section
- 📂 Projects showcase
- 💼 Experience section
- 🏆 Achievements section
- 🎯 Activities section
- 📩 Contact form
- 🔐 Secure admin login
- 🔑 JWT-based authentication
- 📋 Admin message dashboard
- 💾 PostgreSQL database integration
- ☁️ Cloud deployment using Render
- 📱 Responsive design for different screen sizes

## 🛠️ Technologies Used

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- React Router
- Vite

### Backend

- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT
- Maven

### Database

- PostgreSQL

### Deployment

- Render
- GitHub
- Docker

## 🏗️ Project Architecture

```text
                ┌─────────────────────┐
                │     React.js        │
                │      Frontend       │
                └──────────┬──────────┘
                           │
                           │ REST API
                           ▼
                ┌─────────────────────┐
                │    Spring Boot      │
                │       Backend       │
                └──────────┬──────────┘
                           │
                           │ JPA
                           ▼
                ┌─────────────────────┐
                │     PostgreSQL      │
                │      Database       │
                └─────────────────────┘
