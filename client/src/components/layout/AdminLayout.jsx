import React, { useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, FolderPlus, Users, MessageSquare, Mail, LogOut } from 'lucide-react';
import { logoutAdmin } from '../../api/auth.service'; // <--- Import this

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  // <--- UPDATED LOGOUT FUNCTION
  const handleLogout = async () => {
    try {
        await logoutAdmin(); // Call backend to clear httpOnly cookies
    } catch (error) {
        console.log("Server logout failed, clearing local state anyway.");
    } finally {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('user');
        navigate('/login');
    }
  };

  // ... rest of your component (menuItems, return, etc.) remains the same ...
  // Ensure the button calls this new handleLogout
  
  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Projects', path: '/admin/projects', icon: <FolderPlus size={20} /> },
    { name: 'Clients', path: '/admin/clients', icon: <Users size={20} /> },
    { name: 'Contact Msgs', path: '/admin/contacts', icon: <MessageSquare size={20} /> },
    { name: 'Subscribers', path: '/admin/subscribers', icon: <Mail size={20} /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-[#1F2937] text-white min-h-screen fixed left-0 top-0 overflow-y-auto">
        <div className="p-6 border-b border-gray-700">
          <h2 className="text-2xl font-bold text-white">Nexus Admin</h2>
        </div>
        <nav className="mt-6 px-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded transition-colors ${
                  isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-700">
            <button 
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-gray-700 hover:text-red-300 rounded transition-colors"
            >
                <LogOut size={20} />
                <span>Logout</span>
            </button>
        </div>
      </aside>
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-6xl mx-auto">
            <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;