import { Outlet, Link } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-800">
      {/* Navbar [Source: 73] */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
               <span className="text-2xl font-bold text-primary">NEXUS</span>
            </div>
            
            {/* Navigation Links */}
            <nav className="hidden md:flex space-x-8">
              {['Home', 'Services', 'Projects', 'Testimonials', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-600 hover:text-primary font-medium transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* Admin Link (Hidden/Subtle for access) */}
            <div className="hidden md:flex">
                <Link to="/login" className="text-sm text-gray-400 hover:text-primary">Admin</Link>
            </div>
          </div>
        </div>
      </header>
      
      {/* Page Content */}
      <main className="flex-grow bg-white">
        <Outlet />
      </main>

      {/* Footer [Source: 73] */}
      <footer className="bg-dark text-white pt-10 pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0">
                    <span className="text-2xl font-bold">NEXUS</span>
                    <p className="text-gray-400 text-sm mt-1">© 2025 All Rights Reserved.</p>
                </div>
                <div className="flex space-x-6">
                    {/* Social Placeholders */}
                    <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">f</div>
                    <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">in</div>
                    <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">t</div>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
};
export default MainLayout;