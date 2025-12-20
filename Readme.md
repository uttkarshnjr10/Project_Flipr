# Real Trust - Construction & Consultation Platform

A full-stack MERN application designed for a construction and consultation firm. It features a modern, responsive public landing page for showcasing projects and services, along with a secure Admin Dashboard ("Nexus Admin") for managing content, viewing client inquiries, and tracking newsletter subscribers.

## 🚀 Features

### Public Landing Page
* **Dynamic Content:** Showcases real-time projects and client testimonials fetched from the database.
* **Contact Form:** "Get a Free Consultation" form that sends data directly to the admin panel.
* **Newsletter Subscription:** Simple footer integration for email marketing collection.
* **Responsive Design:** Built with React & Tailwind CSS for a seamless mobile and desktop experience.

### Admin Dashboard (Nexus Admin)
* **Secure Authentication:** JWT-based Login/Registration system with HttpOnly cookies for security.
* **Project Management:** Upload and manage project details and images (integrated with Cloudinary).
* **Client Management:** Add client testimonials and designations.
* **Inquiry Tracking:** View all submissions from the "Contact Us" form in a tabular format.
* **Subscriber List:** View all email addresses subscribed to the newsletter.
* **Logout:** Secure server-side logout functionality.

## 🛠️ Tech Stack

**Frontend:**
* React.js (Vite)
* Tailwind CSS
* Axios (with interceptors for auth)
* React Router DOM
* React Hook Form & React Toastify
* Lucide React (Icons)

**Backend:**
* Node.js & Express.js
* MongoDB (Mongoose)
* JWT (JSON Web Tokens)
* Multer (File Handling)
* Cloudinary (Image Storage)
* Cors & Cookie-Parser

## 📦 Installation & Setup

### Prerequisites
* Node.js installed
* MongoDB Atlas account (or local instance)
* Cloudinary account

### 1. Server Setup
Navigate to the server directory:
```bash
cd server
npm install

## 🔗 API Endpoints

| Method | Endpoint              | Description                    | Access  |
|------:|------------------------|--------------------------------|---------|
| POST  | /api/v1/users/register | Register a new admin           | Public  |
| POST  | /api/v1/users/login    | Admin login                    | Public  |
| POST  | /api/v1/users/logout   | Admin logout                   | Private |
| GET   | /api/v1/projects       | Get all projects               | Public  |
| POST  | /api/v1/projects       | Create a project               | Private |
| GET   | /api/v1/clients        | Get all clients                | Public  |
| POST  | /api/v1/clients        | Add a client                   | Private |
| POST  | /api/v1/contacts       | Submit contact form            | Public  |
| GET   | /api/v1/contacts       | View contact submissions       | Private |
| POST  | /api/v1/newsletter     | Subscribe to newsletter        | Public  |
| GET   | /api/v1/newsletter     | View newsletter subscribers    | Private |

For the admin you can use a demo account which is already present in database 
    email = user@gmail.com
    password = 123456

🛡️ Security
HttpOnly Cookies: Access tokens are stored in HttpOnly cookies to prevent XSS attacks.

Rate Limiting: Public routes are protected against spam requests.

Protected Routes: Admin pages verify JWT validity before rendering.