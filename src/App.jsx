import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// Pages
import LandingPage from './pages/LandingPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminLayout from './components/layout/AdminLayout';

// Admin Features
import ProjectsManager from './features/admin/ProjectsManager';
import ClientsManager from './features/admin/ClientsManager';
import ContactsViewer from './features/admin/ContactsViewer';
import SubscribersViewer from './features/admin/SubscribersViewer';

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/login",
    element: <AdminLogin />,
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "projects", element: <ProjectsManager /> },
      { path: "clients", element: <ClientsManager /> },
      { path: "contacts", element: <ContactsViewer /> },
      { path: "subscribers", element: <SubscribersViewer /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;