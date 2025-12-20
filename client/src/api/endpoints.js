// src/api/endpoints.js
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";

export const ENDPOINTS = {
  // Public Routes
  PROJECTS: "/projects",       // GET
  CLIENTS: "/clients",         // GET
  CONTACT: "/contacts",        // POST
  NEWSLETTER: "/newsletter",   // POST

  // Admin Routes
  ADMIN_LOGIN: "/users/login", // POST
  ADMIN_REGISTER: "/users/register", // POST (One-time setup)
  ADMIN_LOGOUT: "/users/logout", // POST (Added this)
  ADMIN_PROJECTS: "/projects", // POST (Create)
  ADMIN_CLIENTS: "/clients",   // POST (Create)
  ADMIN_CONTACTS: "/contacts", // GET (View)
  ADMIN_SUBSCRIBERS: "/newsletter", // GET (View)
};