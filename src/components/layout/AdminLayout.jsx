import { Outlet, Link } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-dark text-white min-h-screen p-6">
        <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
        <nav className="space-y-4">
          <Link to="/admin/projects" className="block hover:text-secondary">Projects</Link>
          <Link to="/admin/clients" className="block hover:text-secondary">Clients</Link>
          <Link to="/admin/contacts" className="block hover:text-secondary">Contacts</Link>
          <Link to="/admin/subscribers" className="block hover:text-secondary">Subscribers</Link>
        </nav>
      </aside>
      
      {/* Content Area */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};
export default AdminLayout;