import React from 'react';

const AdminDashboard = () => {
  return (
    <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard Overview</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-gray-500 text-sm font-medium uppercase">Total Projects</h3>
                <p className="text-3xl font-bold text-blue-600 mt-2">--</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-gray-500 text-sm font-medium uppercase">Active Clients</h3>
                <p className="text-3xl font-bold text-green-600 mt-2">--</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-gray-500 text-sm font-medium uppercase">New Messages</h3>
                <p className="text-3xl font-bold text-orange-600 mt-2">--</p>
            </div>
        </div>
        
        <div className="mt-12 bg-blue-50 p-6 rounded-lg border border-blue-100">
            <h3 className="text-lg font-bold text-blue-800 mb-2">Welcome Back!</h3>
            <p className="text-blue-600">
                Select an option from the sidebar to manage your content.
                Remember, image cropping is handled automatically by the backend.
            </p>
        </div>
    </div>
  );
};

export default AdminDashboard;