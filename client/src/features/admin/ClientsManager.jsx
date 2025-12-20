import React, { useState, useEffect } from 'react';
import httpClient from '../../api/httpClient';
import { ENDPOINTS } from '../../api/endpoints';
import { Plus, User } from 'lucide-react';

const ClientsManager = () => {
  const [clients, setClients] = useState([]);
  const [formData, setFormData] = useState({ name: '', designation: '', description: '', image: null });
  const [loading, setLoading] = useState(false);

  const fetchClients = async () => {
    try {
      const res = await httpClient.get(ENDPOINTS.CLIENTS);
      setClients(res.data.data || res.data || []);
    } catch (err) { console.error("Error fetching clients"); }
  };

  useEffect(() => { fetchClients(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.image) return alert("Please select an image");
    
    setLoading(true);
    const data = new FormData();
    data.append('name', formData.name);
    data.append('designation', formData.designation);
    data.append('description', formData.description);
    data.append('image', formData.image);

    try {
      await httpClient.post(ENDPOINTS.ADMIN_CLIENTS, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Client added successfully!');
      setFormData({ name: '', designation: '', description: '', image: null });
      fetchClients();
    } catch (err) {
      alert('Failed to add client');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800">Client Management</h2>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Plus size={20} className="text-blue-600" /> Add New Client
        </h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <input 
              type="text" placeholder="Client Name" required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
            />
             <input 
              type="text" placeholder="Designation (e.g. CEO)" required
              value={formData.designation}
              onChange={(e) => setFormData({...formData, designation: e.target.value})}
              className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <textarea 
              placeholder="Testimonial / Description" required rows="3"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="space-y-4">
             <div className="border-2 border-dashed border-gray-300 rounded-lg h-40 flex flex-col items-center justify-center text-gray-500 bg-gray-50 hover:bg-gray-100 transition cursor-pointer relative">
                <input 
                  type="file" accept="image/*"
                  onChange={(e) => setFormData({...formData, image: e.target.files[0]})}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                {formData.image ? <span className="text-blue-600">{formData.image.name}</span> : <span>Upload Client Photo</span>}
            </div>
            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded font-bold hover:bg-blue-700 transition disabled:opacity-50">
              {loading ? 'Saving...' : 'Add Client'}
            </button>
          </div>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {clients.map((client) => (
          <div key={client._id} className="bg-white p-4 rounded-lg shadow border border-gray-100 flex items-center gap-4">
            <img src={client.image} alt={client.name} className="w-16 h-16 rounded-full object-cover border-2 border-blue-100" />
            <div>
              <h4 className="font-bold text-sm">{client.name}</h4>
              <p className="text-xs text-blue-600">{client.designation}</p>
              <p className="text-xs text-gray-500 mt-1 line-clamp-1">"{client.description}"</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientsManager;