// src/api/endpoints.js
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const ENDPOINTS = {
  PROJECTS: "/projects",
  CLIENTS: "/clients",
  CONTACT: "/contacts",
  NEWSLETTER: "/newsletter",

  ADMIN_LOGIN: "/users/login",
  ADMIN_REGISTER: "/users/register",
  ADMIN_LOGOUT: "/users/logout",
  ADMIN_PROJECTS: "/projects",
  ADMIN_CLIENTS: "/clients",
  ADMIN_CONTACTS: "/contacts",
  ADMIN_SUBSCRIBERS: "/newsletter",
};
